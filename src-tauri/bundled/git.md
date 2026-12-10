---
title: Git
intro: Git version-control shortcuts and workflow.
tags:
 - git
 - version control
---

## Git shortcuts and workflow

### Setup and configuration

| Shortcut | Action | Description |
| --- | --- | --- |
| `git config --global user.name "Your Name Comes Here"` | Set your author name | Run it once before the first commit; the name goes into the author field of every commit you make. |
| `git config --global user.email you@yourdomain.example.com` | Set your author email | With --global the value goes into your per-user configuration file, not into this repository. |
| `git config list` | List all settings | Prints every variable found in the system, per-user and repository files together with its value. |
| `git config get NAME` | Read one setting | Prints the last value stored for the variable and returns exit code 1 when it is not set. |
| `git config set NAME VALUE` | Change a setting | Writes to the repository's own config by default; add --global to store it for your user account. |
| `git help` | List common commands | With no arguments it prints the synopsis and the most commonly used commands. |
| `git help COMMAND` | Open a command manual page | Brings up the manual page of that command, by default with the man program. |
| `git version` | Show the installed version | Prints the Git version number; --build-options adds details of how it was built. |
| `git --version` | Show version (option form) | Converted internally into git version, so both print the same thing. |

### Starting a repository

| Shortcut | Action | Description |
| --- | --- | --- |
| `git init` | Create a repository here | Adds a .git directory to the current folder and overwrites nothing when one is already there. |
| `git init -b BRANCH-NAME` | Choose the first branch name | Overrides the default initial branch name, which the manual gives as master until Git 3.0 switches to main. |
| `git clone REPOSITORY` | Clone a repository | Creates a new directory, a remote-tracking branch for every remote branch, and checks out the initial branch. |
| `git clone --depth DEPTH REPOSITORY` | Make a shallow clone | Truncates history to the given number of commits and implies --single-branch. |
| `git clone -b NAME REPOSITORY` | Clone and check out a branch | Checks out the named branch, not the remote default; a tag name gives a detached HEAD. |
| `git clone --recurse-submodules` | Clone with submodules | Initialises and clones every submodule once the main clone is finished. |

### Staging and committing

| Shortcut | Action | Description |
| --- | --- | --- |
| `git status` | Show working tree status | Lists staged changes, unstaged changes and untracked files. |
| `git status -s` | Show status in short format | Prints one line per path with a two-letter status code. |
| `git add PATHSPEC` | Stage files | Adds the current content of the matching files to the index, ready for the next commit. |
| `git add .` | Stage the current directory | Stages everything under the directory you are in, new files included. |
| `git add -A` | Stage all changes | Also records deletions; without a pathspec it covers the entire working tree. |
| `git add -u` | Stage tracked files only | Stages modifications and deletions of files Git already tracks and adds no new files. |
| `git add -p` | Stage selected hunks | Walks through the changes hunk by hunk so that only part of a file is staged. |
| `git commit` | Commit staged changes | Opens your editor for the message when none is supplied on the command line. |
| `git commit -m MSG` | Commit with a message | Takes the message from the command line; repeating -m adds further paragraphs. |
| `git commit -a` | Commit all tracked changes | Stages modified and deleted tracked files first; files never added stay out. |
| `git commit --amend` | Replace the last commit | Creates a new commit in place of the branch tip, reusing its message unless you change it. |
| `git commit --amend --no-edit` | Amend without editing message | Adds the staged changes to the last commit and keeps its message as it is. |
| `git rm PATHSPEC` | Delete tracked files | Deletes the files on disk and stages their removal for the next commit. |
| `git rm --cached PATHSPEC` | Stop tracking a file | Removes the path from the index only; the file itself stays on disk. |
| `git mv SOURCE DESTINATION` | Rename or move a file | Renames the file, directory or symlink and updates the index in the same step. |
| `git gui` | Open the graphical interface | Tcl/Tk tool for making and amending commits, creating branches, merging and pushing. |
| `git citool` | Open the commit dialog | Graphical one-shot commit: review changes, stage them, type a message and record the commit. |

### Comparing changes

| Shortcut | Action | Description |
| --- | --- | --- |
| `git diff` | Show unstaged changes | Shows edits not yet staged: the working tree against the index. |
| `git diff --cached` | Show staged changes | Compares the index with the last commit: what is staged for the next one. |
| `git diff --staged` | Show staged changes (synonym) | Does exactly what --cached does; both names are accepted. |
| `git diff HEAD` | Show all uncommitted changes | Compares the working tree with the last commit, so staged and unstaged edits show together. |
| `git diff topic master` | Compare two branches | Shows the differences between the tips of the two branches. |
| `git diff topic...master` | Diff since the branch point | Three dots show what changed on master after topic was started from it. |
| `git diff --stat` | Summarise changes per file | Prints a diffstat, a per-file summary of how much changed, in place of the patch text. |
| `git difftool` | Open changes in a diff tool | Takes the same arguments as git diff and opens each changed file in an external tool. |
| `git range-diff RANGE1 RANGE2` | Compare two commit ranges | Shows how two versions of a patch series differ, for example a branch before and after a rebase. |

### Branching and merging

| Shortcut | Action | Description |
| --- | --- | --- |
| `git branch` | List local branches | With no arguments it lists local branches and marks the current one with an asterisk. |
| `git branch BRANCH-NAME` | Create a branch | Points the new branch at the current HEAD but leaves you on the branch you were on. |
| `git branch -d BRANCH-NAME` | Delete a merged branch | Refuses unless the branch is fully merged into its upstream, or into HEAD when it has none. |
| `git branch -D BRANCH-NAME` | Force-delete a branch | Shortcut for --delete --force: removes the branch whatever its merge status. |
| `git branch -m OLD-BRANCH NEW-BRANCH` | Rename a branch | Renames the branch together with its configuration and reflog. |
| `git branch -a` | List local and remote branches | Adds the remote-tracking branches to the usual list of local ones. |
| `git branch --merged` | List merged branches | Lists only branches whose tips are reachable from HEAD, or from a commit you name. |
| `git branch --show-current` | Print the current branch | Prints the branch name alone, or nothing in detached HEAD state. |
| `git switch BRANCH` | Switch to a branch | Makes the working tree and index match that branch; later commits are added to it. |
| `git switch -c NEW-BRANCH` | Create and switch to a branch | Creates the branch at the current commit, or at a start point you add, and switches to it. |
| `git switch -` | Switch to the previous branch | Returns to the branch you were on before the last switch. |
| `git checkout BRANCH` | Switch branches with checkout | One command with two modes, switching branches and restoring files; git switch covers the first. |
| `git checkout -b NEW-BRANCH` | Create and check out a branch | Starts the branch at the current commit unless a start point follows, then checks it out. |
| `git merge COMMIT` | Merge into the current branch | Brings the history of the named branch or commit into the current branch, with a merge commit when needed. |
| `git merge --no-ff` | Always create a merge commit | Records a merge commit even when the branch could simply be fast-forwarded. |
| `git merge --squash` | Squash a branch into one change | Applies the combined changes to the working tree and index without committing or recording a merge. |
| `git merge --abort` | Cancel a conflicted merge | Stops the merge and tries to put the working tree back as it was before. |
| `git merge --continue` | Finish a merge | Concludes the merge once every conflict has been resolved and staged. |
| `git mergetool` | Resolve conflicts in a tool | Opens each conflicted file in a merge utility; typically run after a merge stops on conflicts. |
| `git merge-tree BRANCH1 BRANCH2` | Merge without touching files | Performs the merge without reading or writing the working tree or index and makes no commit. |
| `git rerere` | Reuse recorded resolutions | Replays how you resolved a conflict when the same one returns; needs rerere.enabled set. |

### Remotes and syncing

| Shortcut | Action | Description |
| --- | --- | --- |
| `git remote` | List remotes | With no arguments it prints the names of the existing remotes. |
| `git remote -v` | List remotes with URLs | Shows the URL after each remote name. |
| `git remote add NAME URL` | Add a remote | Registers the repository under that name so git fetch can update its remote-tracking branches. |
| `git remote remove NAME` | Remove a remote | Deletes the remote together with its remote-tracking branches and settings. |
| `git remote set-url NAME NEWURL` | Change a remote URL | Replaces the URL stored for the remote; --push changes the push URL only. |
| `git fetch` | Download from a remote | Updates the remote-tracking branches; the remote defaults to origin or to the upstream of the current branch. |
| `git fetch --all` | Fetch from all remotes | Fetches from every configured remote in one run. |
| `git fetch --prune` | Fetch and prune stale branches | Also removes remote-tracking references that no longer exist on the remote. |
| `git pull` | Fetch and integrate | Runs git fetch, then integrates the upstream branch into the current one; by default only as a fast-forward. |
| `git pull --rebase` | Pull with rebase | Rebases your local commits on top of the fetched branch in place of a merge. |
| `git pull --ff-only` | Pull by fast-forward only | The default mode: updates by fast-forward and stops with an error if the two branches have diverged. |
| `git pull --no-rebase` | Pull with a merge | Merges the fetched branch into yours, which records a merge commit when the two have diverged. |
| `git push` | Upload commits to a remote | With no arguments it normally pushes the current branch to its upstream branch of the same name. |
| `git push origin main` | Push a branch to a remote | Updates main on the remote called origin from your local main. |
| `git push --set-upstream REMOTE BRANCH` | Push and set upstream | Short form -u; records the remote branch as the upstream that a bare git pull then uses. |
| `git push --force-with-lease` | Force push safely | Overwrites the remote branch only if it still points where your remote-tracking ref says it does. |
| `git push --force` | Force push | Disables the ancestry check, so commits on the remote that you do not have are lost. |
| `git push --tags` | Push all tags | Sends every local tag along with the refs you name. |
| `git push origin :experimental` | Delete a remote branch | An empty source before the colon deletes the matching branch on origin. |

### Inspecting history

| Shortcut | Action | Description |
| --- | --- | --- |
| `git log` | Show commit history | Lists the commits reachable from HEAD, newest first, with author, date and message. |
| `git log --oneline` | Show one line per commit | Shorthand for --pretty=oneline --abbrev-commit: an abbreviated hash and the subject. |
| `git log --graph` | Draw the branch graph | Draws the branch and merge structure as a text graph beside the commits. |
| `git log -p` | Show patches in the log | Prints the diff each commit introduces below its log message. |
| `git log --follow builtin/rev-list.c` | Follow a file across renames | History of one file, continued past the point where it got its present name. |
| `git log -S'foo()'` | Find commits changing a string | Lists commits whose diff changes how many times the string occurs (the pickaxe search). |
| `git log --since="2 weeks ago" -- gitk` | Limit log by date and path | Only commits from the past fortnight that touch the file named after the two dashes. |
| `git log -3` | Limit the number of commits | Stops after the three most recent commits; any number works. |
| `git log master..test` | List commits on one branch only | Lists the commits that test has and master does not. |
| `git show` | Show a commit | Defaults to HEAD: prints the log message and the textual diff of that commit. |
| `git show next~10:Documentation/README` | Print a file from a commit | REV:PATH names a file as it was in that commit; here ten commits before the tip of next. |
| `git blame FILE` | Show who changed each line | Annotates every line with the commit and author that last modified it. |
| `git blame -L 40,60 foo` | Blame a line range | Restricts the annotation to lines 40 to 60 of the file foo. |
| `git annotate FILE` | Annotate file lines | Same data as git blame in a slightly different output format; kept for older scripts. |
| `git shortlog` | Summarise commits by author | Groups commit titles under each author, the layout used in release announcements. |
| `git shortlog -s -n` | Rank authors by commit count | Prints only a count per author, sorted from most to fewest. |
| `git describe` | Name a commit after a tag | Prints the nearest reachable tag, plus a commit count and abbreviated hash when the commit itself is untagged. |
| `git reflog` | Show where HEAD has been | Lists recent updates to HEAD, including branch switches; name a ref to see its log. |
| `git grep PATTERN` | Search tracked files | Looks for the pattern in the tracked files of the working tree and prints each hit. |
| `git grep -n` | Search with line numbers | Prefixes every match with its line number. |
| `git bisect start` | Start a bisect session | Begins a binary search for the commit that introduced a bug; mark one bad and one good commit next. |
| `git bisect bad` | Mark a commit as bad | Says the version you just tested is broken; Git then checks out the next commit to test. |
| `git bisect good` | Mark a commit as good | Says the version you just tested works correctly. |
| `git bisect reset` | End a bisect session | Cleans up and returns to the commit that was checked out before the search started. |
| `git show-branch` | Compare branch histories | Draws the commit ancestry of several branches side by side, 26 branches and commits at most. |
| `git whatchanged` | Show logs with raw diffs | Like git log with raw diff output and merges skipped; kept for historical reasons. |
| `gitk` | Open the history browser | Graphical viewer for the commit graph, each commit's details and the files it changed. |
| `git instaweb` | Browse the repository in gitweb | Sets up gitweb and a web server so the local repository can be browsed in a browser. |

### Undoing changes

| Shortcut | Action | Description |
| --- | --- | --- |
| `git restore PATHSPEC` | Discard working tree changes | Overwrites the files with their staged version, so unstaged edits to them are lost. |
| `git restore .` | Discard changes in this directory | Applies the restore to every file under the directory you are in. |
| `git restore --staged PATHSPEC` | Unstage files | Resets the index entries to HEAD; the edits stay in the working tree. |
| `git restore --source master~2 Makefile` | Restore a file from a commit | Takes the file from another commit, here two commits before the tip of master. |
| `git reset` | Unstage everything | Defaults to --mixed and HEAD: the index is reset while files in the working tree stay as they are. |
| `git reset HEAD^` | Undo the last commit, keep edits | Moves the branch back one commit and unstages its changes; the files keep their content. |
| `git reset --soft HEAD^` | Undo the last commit, keep it staged | Moves the branch back one commit and leaves the index and working tree untouched. |
| `git reset --hard` | Discard all uncommitted changes | Resets the index and overwrites tracked files to match HEAD, so local changes are lost. |
| `git reset --hard HEAD^` | Delete the last commit | Drops the newest commit from the branch together with every uncommitted change. |
| `git reset --hard HEAD~3` | Delete the last three commits | Rewinds the branch and discards those changes; not for commits already given to others. |
| `git reset --hard ORIG_HEAD` | Undo a merge or pull | Returns the branch to where it was before the operation and throws away local changes. |
| `git revert COMMIT` | Reverse a commit | Adds a new commit that undoes the named one, leaving existing history as it is. |
| `git revert HEAD~3` | Revert an older commit | Undoes the fourth-newest commit of the branch in one new commit. |
| `git clean -f` | Delete untracked files | Removes untracked files from the current directory down; -f is required unless clean.requireForce is false. |
| `git clean -n` | Preview what clean would delete | Dry run: lists the untracked files without removing anything. |
| `git clean -d` | Include untracked directories | Lets clean go into untracked directories, which it otherwise leaves alone. |

### Stashing

| Shortcut | Action | Description |
| --- | --- | --- |
| `git stash` | Stash uncommitted changes | Saves staged and unstaged changes to tracked files and resets the working tree to HEAD. |
| `git stash push -m MESSAGE` | Stash with a description | Saves the changes together with your own description of the stashed state. |
| `git stash -u` | Stash untracked files too | Includes untracked files in the entry and then removes them from the working tree. |
| `git stash list` | List stash entries | Shows every entry, newest first as stash@{0}. |
| `git stash show -p stash@{1}` | Show a stash as a patch | Prints the full diff of the second-newest entry. |
| `git stash pop` | Restore and drop the latest stash | Applies the newest entry and removes it from the list, unless the apply ends in conflicts. |
| `git stash apply` | Restore a stash and keep it | Works like pop but leaves the entry in the stash list. |
| `git stash drop` | Delete a stash entry | Removes the latest entry, or the one you name, without applying it. |
| `git stash clear` | Delete all stash entries | Removes every entry at once; the manual warns they may be impossible to recover. |

### Tags and notes

| Shortcut | Action | Description |
| --- | --- | --- |
| `git tag` | List tags | Prints all tag names; add -l with a pattern to filter them. |
| `git tag TAGNAME` | Create a lightweight tag | Without -a, -s or -u it only creates a name pointing at HEAD or at a commit you add. |
| `git tag -a TAGNAME` | Create an annotated tag | Makes a full tag object with tagger, date and message; an editor opens unless -m is given. |
| `git tag -d TAGNAME` | Delete a tag | Deletes the named local tags; several names can be given at once. |
| `git tag -l PATTERN` | List tags matching a pattern | Treats the pattern as a shell wildcard and prints only the matching tag names. |
| `git verify-tag TAG` | Check tag signatures | Validates the signature that git tag put on each tag object listed. |
| `git verify-commit COMMIT` | Check commit signatures | Validates the signature that git commit -S put on the commits you name. |
| `git notes` | List commit notes | Notes attach extra text to a commit without changing the commit itself. |

### Rebasing and cherry-picking

| Shortcut | Action | Description |
| --- | --- | --- |
| `git rebase` | Rebase onto the upstream branch | With no arguments it replays your commits on the configured upstream of the current branch. |
| `git rebase master` | Rebase onto another branch | Reapplies the commits of the checked-out branch on top of the tip of master. |
| `git rebase -i HEAD~5` | Edit the last five commits | Opens the todo list for those commits so you can reorder, squash, reword or drop them. |
| `git rebase --onto master next topic` | Move a branch to a new base | Replays the commits of topic that are not in next onto master. |
| `git rebase --continue` | Continue after conflicts | Resumes the rebase once the conflicted files are fixed and marked resolved with git add. |
| `git rebase --abort` | Cancel a rebase | Ends the operation and puts the branch back where it was before the rebase. |
| `git rebase --autosquash` | Fold fixup commits while rebasing | Moves commits whose message starts with fixup! or squash! next to their target and combines them. |
| `git commit --fixup COMMIT` | Commit a fix for an earlier commit | Makes a fixup! commit that a later rebase with --autosquash folds into the named commit. |
| `git cherry-pick COMMIT` | Copy a commit onto this branch | Applies the change that commit introduced and records it as a new commit here. |
| `git cherry-pick --continue` | Continue a cherry-pick | Carries on with the sequence after the conflicts have been resolved. |
| `git cherry-pick --abort` | Cancel a cherry-pick | Gives up on the sequence and restores the state from before it started. |
| `git history reword COMMIT` | Reword an older commit | Experimental command: opens an editor on that commit's message and changes nothing else in it. |
| `git filter-branch` | Rewrite history with filters | Rewrites whole branches through custom filters; the manual warns of pitfalls and recommends git filter-repo. |
| `git replace OBJECT REPLACEMENT` | Substitute one object for another | Creates a ref under refs/replace/ so that Git reads the replacement wherever the original is used. |

### Worktrees, submodules and sparse checkout

| Shortcut | Action | Description |
| --- | --- | --- |
| `git worktree add PATH` | Add a working tree | Creates a second checkout at that path on a new branch named after the last path component. |
| `git worktree list` | List working trees | Shows each working tree with its path, checked-out commit and branch; the main one comes first. |
| `git worktree remove WORKTREE` | Remove a working tree | Works only on a clean linked working tree unless -f is added; the main one cannot be removed. |
| `git submodule` | Show submodule status | Called without a subcommand it reports the state of each submodule. |
| `git submodule add REPOSITORY PATH` | Add a submodule | Clones the repository at that path and stages the new submodule for the next commit of the superproject. |
| `git submodule update` | Check out submodule commits | Clones missing submodules and checks out the commit the superproject records for each. |
| `git submodule update --init --recursive` | Fetch all nested submodules | Initialises and updates every submodule, including those inside other submodules. |
| `git sparse-checkout set MY/DIR1 SUB/DIR2` | Limit checkout to directories | Keeps the files under the listed directories, plus those directly in their parent folders and at top level. |
| `git sparse-checkout disable` | Turn sparse checkout off | Brings every tracked file back into the working directory. |
| `git backfill` | Download missing blobs | In a blobless partial clone, fetches the missing file contents in batches ahead of time. |

### Patches and email

| Shortcut | Action | Description |
| --- | --- | --- |
| `git format-patch origin` | Export commits as patch files | Writes one mail-formatted file per commit that is on your branch but not on origin. |
| `git am` | Apply patches from a mailbox | Reads mbox files, or standard input, and turns each message into a commit. |
| `git am --continue` | Continue applying patches | Carries on after a failed patch has been fixed up by hand and staged. |
| `git apply PATCH` | Apply a patch file | Changes working tree files only and makes no commit; also works outside a repository. |
| `git send-email FILE` | Email patch files | Sends each patch as a mail; a directory or a revision list can be given in place of files. |
| `git imap-send` | Upload patches to an IMAP folder | Reads a mailbox made by git format-patch from standard input and stores it in your drafts folder. |
| `git request-pull START URL` | Write a pull request summary | Prints a summary of your changes since the start commit and where they can be pulled from. |
| `git quiltimport` | Apply a quilt patch series | Applies the series to the current branch, keeping patch order, boundaries and descriptions. |

### Maintenance and repair

| Shortcut | Action | Description |
| --- | --- | --- |
| `git gc` | Clean up and optimise | Compresses file revisions and removes unreachable objects to save disk space and speed things up. |
| `git maintenance run` | Run maintenance tasks now | Runs the enabled maintenance tasks once; by default that is only gc. |
| `git fsck` | Check repository integrity | Checks that every object is valid and connected, and reports dangling or corrupt ones. |
| `git prune` | Delete unreachable objects | Removes loose objects that no ref can reach; normally git gc runs it for you. |
| `git repack` | Pack loose objects | Combines objects not yet in a pack into one; with -a everything is rebuilt into a single pack. |
| `git pack-refs` | Pack branch and tag refs | Stores many refs in the single file packed-refs rather than one file per ref. |
| `git count-objects` | Count loose objects | Reports how many unpacked objects exist and the disk space they take; -v gives more detail. |
| `git refs list` | List references | Alias of git for-each-ref: lists refs with filtering, sorting and custom formats. |
| `git archive -o latest.zip HEAD` | Export a commit as an archive | Writes the files of the latest commit to latest.zip; the format follows the file extension. |
| `git bundle create file.bundle master` | Pack history into one file | Writes master and its history to a file that another machine can clone or fetch from offline. |
| `git fast-export` | Dump history as a stream | Writes revisions in the text format that git fast-import reads back. |
| `git fast-import` | Import a history stream | Reads commands and data from standard input and writes packfiles; normally driven by an importer. |
| `git bugreport` | Create a bug report file | Collects system and repository details plus a questionnaire into one text file you can send to the Git list. |
| `git diagnose` | Collect diagnostics as a zip | Packages details of the machine, the Git client and the repository state into a zip archive. |

### Other version control systems

| Shortcut | Action | Description |
| --- | --- | --- |
| `git svn clone http://svn.example.com/project/trunk` | Clone a Subversion repository | Creates a Git repository tracking that Subversion path; later changes flow both ways. |
| `git p4 clone P4-DEPOT-PATH` | Clone a Perforce depot | Creates a Git repository from one or more p4 depot paths. |
| `git cvsimport` | Import a CVS repository | Needs cvsps version 2, which the manual calls deprecated; it suggests cvs2git for one-off imports. |
| `git cvsexportcommit COMMIT-ID` | Export a commit to CVS | Applies one Git commit to a CVS checkout and does not commit there by default. |
| `git cvsserver` | Serve a repository to CVS clients | Emulation layer that lets CVS clients work against a Git repository; not every CVS method is implemented. |
| `git archimport` | Import from GNU Arch | Imports one or more Arch repositories and marks merges where it can find the source branch. |
