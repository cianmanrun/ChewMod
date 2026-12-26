"""Set the public Solana contract address with existing ChewMod Git permissions."""
import json
import subprocess
import sys
import time
import urllib.request
from pathlib import Path

REF = "refs/heads/runtime"
URL = "https://api.github.com/repos/cianmanrun/ChewMod/contents/ca.json?ref=runtime"
SIGNAL = "https://ntfy.sh/chewmod-runtime-8b392661719247a5a2ccb7c9"
ROOT = Path(__file__).resolve().parent
ALPHABET = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz"


def valid(address):
    if not isinstance(address, str) or not 32 <= len(address) <= 44:
        return False
    value = 0
    for ch in address:
        if ch not in ALPHABET:
            return False
        value = value * 58 + ALPHABET.index(ch)
    return (value.bit_length()+7)//8 + len(address)-len(address.lstrip("1")) == 32


def git(*args, data=None):
    return subprocess.check_output(["git", "-c", "http.version=HTTP/1.1", *args],
                                   input=data, cwd=ROOT).decode().strip()


def publish(address):
    if address is not None and not valid(address):
        sys.exit("Expected a Solana mint public key. No change made.")
    urls = ("https://github.com/cianmanrun/ChewMod", "git@github.com:cianmanrun/ChewMod")
    for flags in ([], ["--push"]):
        if git("remote", "get-url", *flags, "origin").removesuffix(".git") not in urls:
            sys.exit("Unexpected remote. No change made.")
    parent = []
    previous = 0
    if git("ls-remote", "--heads", "origin", REF):
        git("fetch", "-q", "origin", REF)
        head = git("rev-parse", "FETCH_HEAD")
        if git("ls-tree", "--name-only", head) != "ca.json":
            sys.exit("Unexpected runtime tree. No change made.")
        previous = json.loads(git("show", head+":ca.json"))["revision"]
        parent = ["-p", head]
    config = dict(address=address, revision=max(time.time_ns()//1_000_000, previous+1))
    blob = git("hash-object", "-w", "--stdin", data=(json.dumps(config)+"\n").encode())
    tree = git("mktree", data=("100644 blob "+blob+"\tca.json\n").encode())
    commit = git("commit-tree", tree, *parent, "-m", "Update ChewMod public contract address")
    git("push", "origin", commit+":"+REF)
    start = time.monotonic()
    print("Pushed", commit, config, flush=True)
    # The relay cannot set a contract. It only asks browsers to check GitHub.
    try:
        ping = urllib.request.Request(SIGNAL, data=str(config["revision"]).encode(),
                                      headers={"Content-Type":"text/plain", "Cache":"yes"})
        with urllib.request.urlopen(ping, timeout=5) as reply:
            print("Refresh event", reply.status, flush=True)
    except OSError:
        print("Refresh relay unavailable. Scheduled reconciliation remains active.")
    while time.monotonic()-start < 35:
        try:
            check = urllib.request.Request(URL+"&check="+str(time.time_ns()),
                                           headers={"Accept": "application/vnd.github.raw+json"})
            with urllib.request.urlopen(check, timeout=5) as response:
                if json.load(response) == config:
                    print(f"Public read-back confirmed after {time.monotonic()-start:.2f}s")
                    return
        except (OSError, ValueError):
            pass
        time.sleep(1)
    sys.exit("Push succeeded, but public read-back is pending. Check the runtime branch.")


if __name__ == "__main__":
    if sys.argv[1:] == ["clear"]:
        publish(None)
    elif len(sys.argv) == 3 and sys.argv[1] == "set":
        publish(sys.argv[2])
    else:
        sys.exit("Usage: python publish_ca.py set MINT | clear")
