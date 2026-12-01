---
title: Docker
intro: This is a quick reference cheat sheet for Docker. And you can find the most common Docker commands here.
tags:
  - container
  - virtual
---

## Docker Keyboard Shortcuts

### Running containers

| Shortcut | Action | Description |
| --- | --- | --- |
| `docker run` | Run a new container | Creates a container from an image and starts it; a missing image is pulled first. |
| `docker run -it IMAGE sh` | Open a shell in a new container | Works when the image has sh on its PATH; -i keeps input open and -t gives it a terminal. |
| `docker run -it debian` | Run interactively | With no command given, the image default starts, attached to a terminal you can type into. |
| `docker run -d IMAGE_NAME` | Run in the background | Detached mode prints the ID of the new container and hands the prompt back. |
| `docker run -d -p 80:80 my_image nginx -g 'daemon off;'` | Run a detached web server | A detached container stops when its root process returns, so the server is kept in the foreground. |
| `docker run --name test -d nginx:alpine` | Run with a chosen name | Later commands can address the container as test; without --name the daemon invents a random one. |
| `docker run -d -p 8080:80 nginx` | Publish a port | Requests to port 8080 on the host are forwarded to port 80 inside the container. |
| `docker run -p 127.0.0.1:80:8080/tcp nginx:alpine` | Publish on one host address | Maps container port 8080 to TCP port 80 on 127.0.0.1 only; with no address every interface is used. |
| `docker run -P nginx:alpine` | Publish all exposed ports | Each port the image marks as exposed gets a random free port on the host. |
| `docker run --expose 80 nginx:alpine` | Expose a port without publishing | Marks port 80 as exposed for -P and other containers; nothing is opened on the host. |
| `docker run -e MYVAR1 --env MYVAR2=foo --env-file ./env.list ubuntu bash` | Set environment variables | Three ways at once: a name passed through from the shell, a name=value pair and a file of variables. |
| `docker run -e "deep=purple" -e today --rm alpine env` | Pass a host variable through | A name with no value, here today, takes whatever that variable holds on the host. |
| `docker run --env-file env.list ubuntu env \| grep -E 'VAR\|USER'` | Load variables from a file | Lines are VARIABLE=value or a bare name read from the local environment; lines starting with # are skipped. |
| `docker run -v ./content:/content -w /content -i -t ubuntu pwd` | Bind-mount a host folder | Mounts the content folder at /content and works from there; relative host paths need Engine 23 or newer. |
| `docker run -t -i --mount type=bind,src=/data,dst=/data busybox sh` | Mount with --mount syntax | Same job as -v written as key=value fields; the reference recommends this form. |
| `docker run -d -v hello:/world busybox ls /world` | Mount a named volume | The volume hello, created beforehand, appears inside the container at /world. |
| `docker run -w /path/to/dir/ ubuntu pwd` | Set the working directory | The command runs in that directory, which is created inside the container when it is missing. |
| `docker run --read-only -v /icanwrite busybox touch /icanwrite/here` | Read-only root filesystem | Writing then works only under the volumes you mount, here /icanwrite. |
| `docker run -d --tmpfs /run:rw,noexec,nosuid,size=65536k my_image` | Mount an in-memory tmpfs | The text after the colon uses the same option names as the Linux tmpfs mount. |
| `docker run --rm -v /foo -v awesome:/bar busybox top` | Remove the container on exit | On exit the container and its anonymous volume /foo are deleted; the named volume awesome survives. |
| `echo hello \| docker run --rm -i busybox cat` | Pipe input into a container | With -i and no -t, standard input stays open so the container can sit in a shell pipeline. |
| `docker run -itd --network=my-net busybox` | Run on a chosen network | On a user-created bridge network, containers can reach each other by container name. |
| `docker run --restart=always redis` | Restart automatically | Docker starts the container again whenever it exits; the default policy is no. |
| `docker run --restart=on-failure:10 redis` | Restart on failure, with a limit | Restarts only after a non-zero exit status and gives up after ten failures in a row. |
| `docker run -d --name redis --restart unless-stopped redis` | Restart unless stopped by hand | Comes back after a crash or a daemon restart, but stays down once you stop it yourself. |
| `docker run -it -m 300M ubuntu:24.04 /bin/bash` | Limit memory | Caps the processes in the container at 300M of memory. |
| `docker run -it --cpus=".5" ubuntu /bin/bash` | Limit CPU time | On a one-CPU host this holds the container to at most half of the CPU every second. |
| `docker run -it --rm --gpus all ubuntu nvidia-smi` | Give access to NVIDIA GPUs | Needs the NVIDIA container runtime on the host; a device= value picks single GPUs instead of all. |
| `docker run -it --entrypoint /bin/bash example/redis` | Override the entrypoint | Starts Bash in place of the binary the image is set up to launch. |
| `docker run --pull=never hello-world` | Run without pulling | Fails with an error when the image is not in the local cache, where the default would download it. |
| `docker run --add-host=my-hostname=8.8.8.8 --rm -it alpine` | Add a hosts-file entry | Writes the name and its address into /etc/hosts inside the container. |
| `docker run -l my-label --label com.example.foo=bar ubuntu bash` | Label a container | Labels are metadata that filters such as docker ps --filter label= can match. |
| `docker run -t -i --privileged ubuntu bash` | Run with full privileges | Turns on all kernel capabilities and host device access; the reference says to use it with caution. |
| `docker create` | Create without starting | Prepares a container from an image and prints its ID; it stays in the created state until started. |
| `docker container create -i -t --name mycontainer alpine` | Create an interactive container | Sets up a terminal-ready container for later; nothing runs yet. |
| `docker container start --attach -i mycontainer` | Start and attach | Together with the create line above, this equals one docker run -it. |
| `docker start` | Start stopped containers | Takes one or more names or IDs; -a attaches the output and -i the input. |

### Listing containers and reading logs

| Shortcut | Action | Description |
| --- | --- | --- |
| `docker ps` | List running containers | Only running containers appear by default, which is why an exited one seems to be missing. |
| `docker ps -a` | List all containers | Adds stopped and exited containers to the list. |
| `docker ps --no-trunc` | Show untruncated output | Prints full container IDs and complete commands in place of the shortened columns. |
| `docker ps --size` | Show disk use per container | Adds a SIZE column with two on-disk figures for each container; -s is the short flag. |
| `docker ps --filter status=running` | Filter by status | Other values include created, restarting, paused, exited and dead. |
| `docker ps -a --filter 'exited=0'` | Filter by exit code | Finds containers that finished successfully; any other code, such as 137, works the same way. |
| `docker ps --filter "name=nostalgic"` | Filter by name | Matches every container whose name contains the given text. |
| `docker ps --filter ancestor=ubuntu` | Filter by image | Lists containers started from that image; with no tag written, latest is assumed. |
| `docker ps --filter "label=color=blue"` | Filter by label | Give a label key alone to match any value, or key=value for an exact match. |
| `docker ps --format "{{.ID}}: {{.Command}}"` | Print chosen fields | A Go template replaces the table; start it with the word table to keep column headers. |
| `docker ps --format json` | Output as JSON | |
| `docker ps -q --filter ancestor=nginx:alpine` | Print container IDs only | The quiet flag leaves just the IDs, ready to feed into another command. |
| `docker logs` | Show container logs | Prints what the container has logged up to now and returns. |
| `docker logs -f CONTAINER_NAME` | Follow the logs | Keeps the command attached and prints new STDOUT and STDERR lines as the container writes them. |
| `docker logs -n 5 0246aa4d1448` | Show the last lines | Prints only the final five lines; the long flag is --tail. |
| `docker logs --timestamps` | Prefix lines with timestamps | Each entry starts with an RFC 3339 timestamp with nanoseconds. |
| `docker logs -f --until=2s test` | Show logs up to a time | Stops at entries older than two seconds; --since sets the opposite boundary. |
| `docker inspect` | Inspect any object | Returns low-level details of containers, images, networks or volumes as a JSON array. |
| `docker inspect --format='{{range .NetworkSettings.Networks}}{{.IPAddress}}{{end}}' $INSTANCE_ID` | Get a container IP address | A Go template pulls one value out of the JSON, here the address on each network. |
| `docker inspect --format='{{.LogPath}}' $INSTANCE_ID` | Find the log file path | |
| `docker inspect --type=volume myvolume` | Inspect by object type | Settles which object is meant when a container and a volume share one name. |
| `docker inspect --size mycontainer` | Include container size | Adds SizeRootFs and SizeRw, the total size and the size of the writable layer. |
| `docker stats` | Live resource usage | Streams CPU, memory, network and block I/O figures for every running container. |
| `docker stats awesome_brattain 67b2525d8ad1` | Watch selected containers | Names and IDs can be mixed; stopped containers return no data. |
| `docker stats nginx --no-stream --format "{{ json . }}"` | One-off stats as JSON | Takes a single sample and exits, so the result can go straight into a script. |
| `docker top` | List processes in a container | Anything after the container name is handed to ps as options. |
| `docker port` | Show port mappings | Lists which host ports are bound to the ports of one container. |
| `docker port test 7890/tcp` | Look up one port mapping | Answers with the host address bound to that container port and protocol. |
| `docker diff` | List changed files | Marks each path A for added, D for deleted or C for changed since the container was created. |

### Commands and files inside containers

| Shortcut | Action | Description |
| --- | --- | --- |
| `docker exec` | Run a command in a container | Needs a running container; the extra process ends when the main process does. |
| `docker exec -it mycontainer sh` | Open a shell in a container | Starts a new interactive shell session next to the main process. |
| `docker exec -d mycontainer touch /tmp/execWorks` | Run a command in the background | With -d the command is started inside the container and the prompt comes straight back. |
| `docker exec -e VAR_A=1 -e VAR_B=2 mycontainer env` | Run with extra variables | The variables exist only for this one process, not for others in the container. |
| `docker exec -it -w /root mycontainer pwd` | Run in another directory | Without -w the command starts in the working directory set when the container was created. |
| `docker exec -it my_container sh -c "echo a && echo b"` | Run chained commands | A chained or quoted command must go through a shell, because exec expects one executable. |
| `docker attach` | Attach to a running container | Connects the terminal to the main process; Ctrl-p Ctrl-q detaches again if it was started with -i and -t. |
| `docker attach topdemo` | Attach by name | Shows what the main process prints from now on, which can look like a hang when it is silent. |
| `docker cp` | Copy files to or from a container | One side is CONTAINER:PATH, the other a local path; the container may be running or stopped. |
| `docker cp ./some_file CONTAINER:/work` | Copy a file into a container | |
| `docker cp CONTAINER:/var/logs/ /tmp/app_logs` | Copy a folder out of a container | |
| `docker cp CONTAINER:/var/logs/app.log - \| tar x -O \| grep "ERROR"` | Stream a file to stdout | A dash as destination makes cp write a tar stream, which tar then unpacks to the pipe. |
| `docker export` | Export a container filesystem | Writes a tar archive of the filesystem to STDOUT; data in mounted volumes is left out. |
| `docker export --output="latest.tar" red_panda` | Export to a tar file | Same result as redirecting the output with > latest.tar. |
| `docker commit` | Save a container as an image | Turns the file changes and settings of a container into a new image; volume data is not included. |
| `docker commit c3f279d17e0a svendowideit/testimage:version3` | Commit with a repository tag | The container is paused while the image is written unless pausing is switched off. |
| `docker commit --change "ENV DEBUG=true" c3f279d17e0a svendowideit/testimage:version3` | Commit with a Dockerfile change | Applies a Dockerfile instruction such as ENV, CMD or EXPOSE to the image being created. |

### Stopping and removing containers

| Shortcut | Action | Description |
| --- | --- | --- |
| `docker stop` | Stop running containers | Sends SIGTERM first and SIGKILL after a grace period, 10 seconds by default on Linux. |
| `docker restart` | Restart containers | Stops and starts each listed container; -t sets how long to wait before killing it. |
| `docker kill` | Kill running containers | Sends SIGKILL to the main process at once, with no grace period. |
| `docker kill --signal=SIGHUP my_container` | Send another signal | The signal can be a name with or without the SIG prefix, or its number. |
| `docker pause` | Pause containers | Suspends every process in the container; on Linux this uses the freezer cgroup, so the processes do not notice. |
| `docker unpause` | Resume paused containers | Lets the suspended processes of the listed containers carry on. |
| `docker wait` | Wait for containers to stop | Blocks the shell until the container exits, then prints its exit code. |
| `docker rename` | Rename a container | Takes the current name or ID first and the new name second. |
| `docker update` | Change container limits | Adjusts CPU, memory and restart settings on existing containers; not supported for Windows containers. |
| `docker update --cpu-shares 512 -m 300M abebf7571666 hopeful_morse` | Update several containers | Sets a CPU weight and a memory limit on two containers in one call. |
| `docker update --restart unless-stopped redis` | Change the restart policy | Works on a container that is already running, without recreating it. |
| `docker update --restart unless-stopped $(docker ps -q)` | Set a policy on every container | The inner command supplies the IDs of all running containers. |
| `docker rm` | Remove containers | Deletes stopped containers by name or ID; a running one needs --force. |
| `docker rm --force redis` | Force-remove a running container | The main process receives SIGKILL and the container is then deleted. |
| `docker rm --volumes redis` | Remove with anonymous volumes | Volumes that were given a name are kept; -v is the short flag. |
| `docker rm $(docker ps --filter status=exited -q)` | Remove all exited containers | The inner ps prints the IDs of exited containers and rm deletes them; the syntax depends on the shell. |
| `docker ps --filter status=exited -q \| xargs docker rm` | Remove exited containers with xargs | |
| `docker container prune --force --filter "until=5m"` | Prune older stopped containers | Deletes stopped containers created more than five minutes ago and skips the confirmation prompt. |

### Container commands in long form

| Shortcut | Action | Description |
| --- | --- | --- |
| `docker container run` | Run a new container | Full name of docker run; takes the image, then an optional command and its arguments. |
| `docker container create` | Create without starting | Shares most options with run, which itself performs a create before starting. |
| `docker container start` | Start stopped containers | Brings existing containers back up with the configuration they were created with. |
| `docker container stop` | Stop running containers | The first signal can be changed with -s, and the wait before the kill with -t. |
| `docker container restart` | Restart containers | Accepts the same -s signal and -t timeout flags as stop. |
| `docker container kill` | Kill running containers | With -s a different signal is sent, which may leave the container running. |
| `docker container pause` | Pause containers | On Windows only Hyper-V containers can be paused. |
| `docker container unpause` | Resume paused containers | Reverses pause through the same freezer cgroup on Linux. |
| `docker container wait` | Wait for containers to stop | Several containers can be listed; one exit code is printed for each. |
| `docker container rm` | Remove containers | Also spelled docker container remove; -f removes a running container and -v its anonymous volumes. |
| `docker container prune` | Remove all stopped containers | Asks for confirmation first, then reports the deleted IDs and the space reclaimed. |
| `docker container rename` | Rename a container | The container keeps its ID; only the name other commands refer to is replaced. |
| `docker container update` | Change container limits | A container started with --rm cannot have its restart policy changed. |
| `docker container ls` | List containers | Three other spellings do the same job: container list, container ps and plain docker ps. |
| `docker container inspect` | Inspect containers | Like docker inspect but limited to containers; -s adds total file sizes. |
| `docker container logs` | Show container logs | Takes exactly one container; --since and --until narrow the time range. |
| `docker container stats` | Live resource usage | With -a, stopped containers are listed too, and --no-stream prints a single reading. |
| `docker container top` | List processes in a container | Shows the processes running inside one container, seen from the host. |
| `docker container port` | Show port mappings | An optional port and protocol after the name narrows the answer to one mapping. |
| `docker container diff` | List changed files | The container can be named by full ID, short ID or name. |
| `docker container exec` | Run a command in a container | Fails with an error while the container is paused. |
| `docker container attach` | Attach to a running container | Several terminals can attach to the same container at once; --no-stdin attaches output only. |
| `docker container cp` | Copy files to or from a container | Container paths are taken relative to its root directory, so the leading slash is optional. |
| `docker container export` | Export a container filesystem | The -o flag writes the archive to a file without shell redirection. |
| `docker container commit` | Save a container as an image | Flags -a and -m record an author and a commit message with the image. |

### Pulling and listing images

| Shortcut | Action | Description |
| --- | --- | --- |
| `docker pull` | Pull an image | Fetches from Docker Hub unless the name starts with a registry host; with no tag written, latest is used. |
| `docker image pull debian:bookworm` | Pull a specific tag | Layers already stored for another tag of the repository are reused, so only the missing parts download. |
| `docker pull ubuntu@sha256:2e863c44b718727c860746568e1d54afd13b2fa71b160f5cd9058fc436217b30` | Pull by digest | A digest pins one exact image version, so later updates of the tag are not picked up. |
| `docker image pull myregistry.local:5000/testing/test-image` | Pull from another registry | Registry host and port go in front of the repository path, with no https:// prefix. |
| `docker image pull --all-tags ubuntu` | Pull every tag of a repository | Without the flag only one image is fetched, the one tagged latest. |
| `docker pull --platform=linux/riscv64 alpine:latest` | Pull for another platform | Fetches the variant built for that OS and architecture instead of the one matching the host. |
| `docker images` | List local images | Shows repository, tag, ID, age and size; intermediate layers and untagged images stay hidden unless -a is added. |
| `docker images java:8` | List by repository and tag | The name has to match exactly: docker images jav would not list the java image. |
| `docker images --no-trunc` | Show full image IDs | Prints the whole sha256 identifier where the table normally shows twelve characters. |
| `docker images --digests` | Show image digests | Adds a DIGEST column with the content-addressable identifier that v2 registries assign. |
| `docker images --filter "dangling=true"` | List dangling images | Shows untagged leftovers, typically what remains after a rebuild took over the repo:tag. |
| `docker images --filter "label=com.example.version"` | Filter images by label | Matches any image carrying that label key; append =value to require a particular value. |
| `docker images --filter "before=image1"` | Filter by creation order | Keeps images created earlier than image1; the since filter gives the later ones. |
| `docker images --filter=reference='busy*:*libc'` | Filter by name pattern | Wildcards work in both the repository part and the tag part of the pattern. |
| `docker images --format "{{.ID}}: {{.Repository}}"` | Print chosen image fields | A Go template replaces the table; other placeholders include .Tag, .Digest, .CreatedSince and .Size. |
| `docker image ls --tree` | Show platform variants as a tree | Experimental view that nests the per-platform entries under each multi-platform image. |
| `docker history` | Show image layer history | One line per layer, with the instruction that made it, its age and its size. |
| `docker history --format "{{.ID}}: {{.CreatedSince}}" busybox` | Print chosen history fields | Placeholders such as .CreatedBy, .Size and .Comment select what each line contains. |

### Tagging, saving and removing images

| Shortcut | Action | Description |
| --- | --- | --- |
| `docker tag` | Tag an image | Gives an existing image a further name; the source may be an ID, a name or a name with tag. |
| `docker tag httpd fedora/httpd:version1.0` | Tag by image name | Names the local httpd image version1.0 in the fedora repository. |
| `docker tag 0e5574283393 myregistryhost:5000/fedora/httpd:version1.0` | Tag for a private registry | The registry host and port must be part of the name before the image can be pushed there. |
| `docker rmi` | Remove images | Removing by tag only drops that tag while other tags still point at the image; registries are not touched. |
| `docker rmi -f fd484f19954f` | Force-remove by image ID | Needed when one ID carries several tags: all of them are untagged and the image is deleted. |
| `docker rmi $(docker images -f "dangling=true" -q)` | Remove dangling images | The inner command supplies the IDs of all untagged images. |
| `docker image prune -a` | Remove every unused image | Goes beyond dangling images and also deletes tagged ones that no container refers to. |
| `docker image prune -a --force --filter "until=240h"` | Prune images older than a cutoff | Skips the confirmation and removes only unused images created more than 240 hours ago. |
| `docker image prune --filter="label=deprecated"` | Prune images by label | Limits the cleanup to images carrying that label; label!= inverts the test. |
| `docker save` | Save images to a tar file | Writes to STDOUT unless -o names a file; all parent layers and tags go into the archive. |
| `docker save -o fedora-latest.tar fedora:latest` | Save one tag to a file | Naming repo:tag stores just that image; the bare repository name would store every tag. |
| `docker save myimage:latest \| gzip > myimage_latest.tar.gz` | Save as a gzip archive | The tar stream on STDOUT is piped through gzip before it reaches the disk. |
| `docker load` | Load images from a tar archive | Reads STDIN unless -i names a file; images and their tags are restored, compressed archives included. |
| `docker load --input fedora.tar` | Load from a file | |
| `docker load < busybox.tar.gz` | Load from standard input | Shell redirection feeds the archive in; gzip, bzip2, xz and zstd files are unpacked on the fly. |
| `docker import` | Import a tarball as an image | Turns a filesystem archive from a file, a URL or STDIN into a new image. |
| `docker import https://example.com/exampleimage.tgz` | Import from a URL | The result is an untagged image; add a repository name as last argument to tag it. |
| `cat exampleimage.tgz \| docker import - exampleimagelocal:new` | Import from a pipe | The dash stands for STDIN, and the last argument tags the new image. |

### Image commands in long form

| Shortcut | Action | Description |
| --- | --- | --- |
| `docker image ls` | List local images | Also spelled docker image list or docker images; an optional repository name narrows the list. |
| `docker image pull` | Pull an image | The argument is a name with an optional tag or digest; -q hides the progress output. |
| `docker image push` | Push an image | Takes one name with an optional tag; -a pushes all tags of the repository. |
| `docker image build` | Build an image | One of the spellings of docker build; -t names the result and -f picks the Dockerfile. |
| `docker image tag` | Tag an image | Source comes first and the new name second; each may carry its own tag. |
| `docker image inspect` | Inspect images | Prints the stored configuration and metadata as JSON; -f extracts single values with a template. |
| `docker image history` | Show image layer history | With --no-trunc the full creating command of every layer is printed, and -q leaves only IDs. |
| `docker image save` | Save images to a tar file | Several images can be listed; --platform limits the archive to chosen platform variants. |
| `docker image load` | Load images from a tar archive | Takes no positional argument: the archive arrives on STDIN or through -i. |
| `docker image import` | Import a tarball as an image | Flag -c applies Dockerfile instructions to the result and -m stores a commit message. |
| `docker image rm` | Remove images | Also spelled docker image remove or docker rmi; an image used by a running container needs -f. |
| `docker image prune` | Remove dangling images | Asks before deleting; untagged images go by default, and -a widens that to all unused ones. |

### Registry login, search and push

| Shortcut | Action | Description |
| --- | --- | --- |
| `docker login` | Log in to a registry | With no server named it signs in to Docker Hub, by default through a device-code page in the browser. |
| `docker login registry.example.com` | Log in to a self-hosted registry | Add a port after the host when the registry does not listen on 443 or 80. |
| `docker login -u moby` | Log in with a username | The password or access token is then typed at an interactive prompt. |
| `cat ~/my_password.txt \| docker login --username foo --password-stdin` | Log in without a prompt | Taking the password from STDIN keeps it out of the shell history and log files. |
| `docker logout` | Log out of a registry | When no server is given, the default registry of the daemon is the one signed out of. |
| `docker logout localhost:8080` | Log out of one registry | |
| `docker search` | Search Docker Hub | Lists matching repositories with their description, star count and an official marker. |
| `docker search --filter is-official=true --filter stars=3 busybox` | Search official images only | Filters add up: here only official images with at least three stars come back. |
| `docker search --filter=stars=3 --no-trunc busybox` | Show full descriptions | Stops the DESCRIPTION column from being cut short. |
| `docker search --format "{{.Name}}: {{.StarCount}}" nginx` | Print chosen search fields | The template can also use .Description, .IsOfficial and the word table for column headers. |
| `docker push` | Push an image | Uploads to Docker Hub or the registry named in the image name; five layers are sent in parallel by default. |
| `docker image tag rhel-httpd:latest registry-host:5000/myadmin/rhel-httpd:latest` | Tag before pushing | The new name carries the registry host, which decides where the push will go. |
| `docker image push registry-host:5000/myadmin/rhel-httpd:latest` | Push to a self-hosted registry | |
| `docker image push --all-tags registry-host:5000/myname/myimage` | Push every tag | Sends all local tags of that repository in one command. |

### Building images

| Shortcut | Action | Description |
| --- | --- | --- |
| `docker build` | Build an image | Alias of docker buildx build; the last argument is the build context: a path, a URL or a dash. |
| `docker build -t IMAGE_NAME .` | Build and tag from this folder | The dot makes the current directory the build context, where the Dockerfile is looked for. |
| `docker buildx build -t docker/fedora-jboss:latest -t docker/fedora-jboss:v2.1 .` | Apply several tags | Repeat -t to give one build result more than one repository name or version. |
| `docker buildx build -f path/to/Dockerfile .` | Use another Dockerfile | Without -f, the file named Dockerfile at the root of the context is read. |
| `docker buildx build --build-arg HTTP_PROXY=http://10.20.30.2:1234 --build-arg FTP_PROXY=http://40.50.60.5:4567 .` | Set build arguments | Each flag fills one ARG of the Dockerfile; unlike ENV, the values do not stay in the image. |
| `docker buildx build -t mybuildimage --target build-env .` | Build up to one stage | In a multi-stage Dockerfile the named stage becomes the result and the ones after it are skipped. |
| `docker buildx build --platform=linux/amd64,linux/arm64,linux/arm/v7 .` | Build for several platforms | The default image store cannot load a multi-platform result, so push it or switch to the containerd store. |
| `docker buildx build --load --progress=plain .` | Show plain build output | Prints the raw output of every step as plain text; --load puts the result into the local image list. |
| `--no-cache` | Build without the cache | A docker build flag: every instruction runs again, ignoring layers cached by earlier builds. |
| `--pull` | Always pull base images | A docker build flag: the registry is asked for newer versions of each image the Dockerfile references. |
| `docker buildx build --no-cache-filter install .` | Skip the cache for one stage | Only the stage called install is rebuilt from scratch; several names are separated by commas. |
| `docker buildx build -o outdir .` | Export files instead of an image | The local exporter writes the files of the build result into that folder on the client. |
| `docker buildx build -t TAG --annotation "foo=bar" --push .` | Build, annotate and push | The --push flag sends the result straight to the registry named in the tag. |
| `docker buildx build --secret id=aws,src=$HOME/.aws/credentials .` | Pass a secret file | A RUN step reads it through a type=secret mount, which keeps credentials out of the image layers. |
| `docker buildx build --ssh default=$SSH_AUTH_SOCK .` | Forward the SSH agent | RUN steps with a type=ssh mount can then reach private repositories with your keys. |
| `docker buildx build --cache-from=type=registry,ref=user/app .` | Reuse cache from a registry | Imports build cache that an earlier build exported to that registry reference. |
| `docker buildx build --cache-to=type=inline .` | Embed cache metadata in the image | |
| `docker buildx build -q --check https://github.com/docker/docs.git` | Run build checks only | Evaluates the checks for the Dockerfile, here in a Git repository, without executing the build. |
| `docker builder prune` | Clear the build cache | Frees cache only; containers, networks and images stay, unlike with docker system prune. |
| `docker builder prune -a` | Clear all unused build cache | Without -a only dangling cache records are removed. |
| `docker init` | Scaffold Docker files for a project | Asks a few questions, then writes a Dockerfile, compose.yaml, .dockerignore and README.Docker.md. |

### Buildx builders and cache

| Shortcut | Action | Description |
| --- | --- | --- |
| `docker buildx build` | Start a BuildKit build | The long form behind docker build; docker buildx b is a further short spelling. |
| `docker buildx bake` | Build targets from a file | Runs the targets defined in an HCL, JSON or Compose file, in parallel. |
| `docker buildx bake -f docker-bake.dev.hcl db webapp-release` | Bake chosen targets | Names the definition file with -f, then lists just the targets to build. |
| `docker buildx bake -f docker-bake.hcl --print db` | Preview a bake target | Shows the resolved build options for the target as JSON and builds nothing. |
| `docker buildx bake --list=targets` | List bake targets | Reads the bake file and prints what can be built; --list=variables shows its variables. |
| `docker buildx bake --set *.platform=linux/arm64` | Override a target value | The part before the first dot is a target pattern, so * applies the change to every target. |
| `docker buildx create` | Create a builder | Makes an isolated builder for a Docker context or endpoint; with no argument the current configuration is used. |
| `docker buildx create --use --name mybuild node-amd64` | Create and select a builder | Gives the builder a name and, through --use, makes it the current one straight away. |
| `docker buildx create --name eager_beaver --append mycontext2` | Add a node to a builder | With --append the named builder gains a node instead of being replaced. |
| `docker buildx ls` | List builders | Shows every builder with its nodes, driver, status and platforms; an asterisk marks the current one. |
| `docker buildx inspect` | Inspect a builder | Reports on the current builder, or on the one whose name is given. |
| `docker buildx inspect --bootstrap` | Boot and inspect a builder | Makes sure the builder has started before its details are printed. |
| `docker buildx use` | Switch the current builder | Later build commands run on the named builder; a context name selects the default builder of that context. |
| `docker buildx stop` | Stop a builder | Halts the current or named builder, but the next buildx build may start it again. |
| `docker buildx rm` | Remove builders | Deletes the current or named builder; trying it on the default builder does nothing. |
| `docker buildx rm --all-inactive` | Remove inactive builders | Asks for confirmation first unless --force is added. |
| `docker buildx du` | Show build cache disk usage | Lists build cache records with their size, last access time and whether they are reclaimable. |
| `docker buildx du --verbose` | Show detailed cache records | Same as --format=pretty: every record is printed as a block of fields. |
| `docker buildx prune` | Remove build cache | Empties the cache of the selected builder after a confirmation prompt. |
| `docker buildx prune --filter "until=24h"` | Prune cache by last use | Keeps the records used within the last 24 hours and removes the rest. |
| `docker buildx imagetools` | Work with registry images | Subcommand group for manifest lists: useful for checking multi-platform images and attestations. |
| `docker buildx imagetools inspect` | Inspect an image in a registry | |
| `docker buildx imagetools create` | Combine images into a new one | |
| `docker buildx history` | Work with build records | Subcommand group; its ls, inspect, logs and rm subcommands list, examine and delete past builds. |
| `docker buildx history ls` | List build records | |
| `docker buildx history logs` | Print the log of a build | |
| `docker buildx policy` | Work with build policies | Subcommand group with eval, which evaluates a policy for a source, and test, which runs policy tests. |
| `docker buildx debug` | Start the build debugger | |
| `docker buildx dap` | Start a DAP debugger | |
| `docker buildx dial-stdio` | Proxy stdio to a builder | Meant for tools that talk to the builder through the BuildKit API, not for people. |
| `docker buildx version` | Show the Buildx version | Prints the module path, the version number and the commit it was built from. |

### Volumes

| Shortcut | Action | Description |
| --- | --- | --- |
| `docker volume create` | Create a volume | Docker invents a random name when none is given; the local driver is the default. |
| `docker volume create my-vol` | Create a named volume | |
| `docker volume create the-doctor --label is-timelord=yes` | Create a labelled volume | A label is metadata that volume ls and volume prune filters can select on. |
| `docker volume ls` | List volumes | Lists every volume Docker knows with its driver; -q prints names only. |
| `docker volume ls -f dangling=true` | List unused volumes | Dangling here means no container references the volume. |
| `docker volume ls -f name=rose` | Filter volumes by name | Matches every volume whose name contains the given text. |
| `docker volume ls --filter label=is-timelord=yes` | Filter volumes by label | Use the key alone to match any value, or key=value for one value. |
| `docker volume ls --format "{{.Name}}: {{.Driver}}"` | Print chosen volume fields | A Go template replaces the table; .Mountpoint, .Labels and .Scope are among the placeholders. |
| `docker volume inspect` | Inspect volumes | Returns a JSON array with driver, labels, mount point and scope for each volume named. |
| `docker volume inspect --format '{{ .Mountpoint }}' myvolume` | Find where a volume is stored | Prints only the host path the volume data lives under. |
| `docker volume rm` | Remove volumes | Fails for a volume that a container still uses. |
| `docker volume prune` | Remove unused volumes | By default only anonymous volumes that no container references are deleted. |
| `docker volume prune -a` | Prune named volumes too | Extends the cleanup from anonymous volumes to every unused volume, so check for data you still need. |
| `docker volume prune --filter "label!=keep"` | Prune volumes except labelled ones | Spares any volume that carries the label keep. |
| `docker volume update` | Update a cluster volume | Applies to Swarm cluster volumes only, for example to change their availability. |
| `docker run --rm --volumes-from dbstore -v $(pwd):/backup ubuntu tar cvf /backup/backup.tar /dbdata` | Back up a volume | A throwaway container mounts the volumes of dbstore plus the current folder and writes a tar file there. |

### Networks

| Shortcut | Action | Description |
| --- | --- | --- |
| `docker network create` | Create a network | Makes a bridge network unless another driver is chosen with -d. |
| `docker network create -d bridge my-bridge-network` | Create a bridge network | A bridge network is isolated to one Docker host; spanning several hosts takes an overlay network. |
| `docker network create --driver=bridge --subnet=192.168.0.0/16 br0` | Create a network with a subnet | Sets the address range yourself instead of letting the daemon pick a free one. |
| `docker network create --ipv6 --subnet 2001:db8:1234::/64 my-net` | Create an IPv6 bridge network | |
| `docker network ls` | List networks | Shows ID, name, driver and scope of every network the daemon knows. |
| `docker network ls --filter driver=bridge` | Filter networks by driver | Finds the networks managed by one driver, here bridge. |
| `docker network ls --filter type=custom` | List user-defined networks | The value builtin lists the predefined networks instead. |
| `docker network ls --no-trunc` | Show full network IDs | |
| `docker network inspect` | Inspect networks | Prints the details of each named network as JSON; -f pulls out single values with a template. |
| `docker network inspect bridge` | Inspect the default bridge | Shows which containers sit on the default network and the IP address each one received. |
| `docker network connect` | Connect a container | Takes the network first and the container second; the container can then talk to others on it. |
| `docker network connect multi-host-network container1` | Attach a running container | Works on a container that is already running. |
| `docker network connect --ip 10.10.36.122 multi-host-network container2` | Connect with a fixed IP address | Assigns that address to the interface the container gets on this network. |
| `docker network connect --alias db --alias mysql multi-host-network container2` | Connect with network aliases | Other containers on that network can then reach it under the extra names. |
| `docker network disconnect` | Disconnect a container | The container has to be running; -f forces the disconnect. |
| `docker network rm` | Remove networks | Every container must be disconnected from the network before it can be deleted. |
| `docker network rm 3695c422697f my-network` | Remove several networks | IDs and names can be mixed; a failure on one does not stop the others. |
| `docker network prune` | Remove unused networks | Deletes the networks that no container references, after asking for confirmation. |
| `docker network prune --force --filter until=5m` | Prune older unused networks | No prompt, and only networks created more than five minutes ago are affected. |

### Compose project lifecycle

| Shortcut | Action | Description |
| --- | --- | --- |
| `docker compose` | Run a Compose subcommand | Parent command of everything below; global options such as -f, -p and --profile go before the subcommand. |
| `docker compose up` | Start a Compose project | Builds, creates and starts the services, then stays attached to their combined output until interrupted. |
| `docker compose up -d` | Start in the background | Detached mode gives the prompt back and leaves the containers running. |
| `docker compose up --build` | Rebuild images, then start | Service images are built first instead of reusing the ones that already exist. |
| `docker compose up --force-recreate` | Recreate all containers | Replaces every container even when nothing in its configuration or image is different. |
| `docker compose up --watch` | Start with file watch | Services with watch rules are synced or rebuilt whenever their source files are saved. |
| `docker compose --dry-run up --build -d` | Preview a command in dry run | Prints each step Compose would take and leaves the stack untouched; read-only commands like ps do not support it. |
| `docker compose down` | Stop and remove a project | Removes the containers and networks that up made; volumes are kept. |
| `docker compose down -v` | Remove a project with its volumes | Also deletes the named volumes declared in the Compose file, so their data is gone. |
| `docker compose down --remove-orphans` | Remove orphan containers too | Clears containers left over from services that the Compose file no longer defines. |
| `docker compose down --rmi local` | Remove the service images too | The value local spares images with a custom tag, while all deletes every image the services use. |
| `docker compose stop` | Stop services | Containers are halted but kept, so docker compose start can bring them back. |
| `docker compose stop phpmyadmin` | Stop one service | Naming a service limits the command to it and leaves the rest of the project running. |
| `docker compose start` | Start existing services | Only starts containers that already exist; it never creates new ones. |
| `docker compose start --wait` | Start and wait until healthy | Returns once the services report running or healthy and implies detached mode. |
| `docker compose restart` | Restart services | Edits to the Compose file are not applied by a restart; that takes docker compose up. |
| `docker compose pause` | Pause services | Freezes the running containers of the services until unpause is called. |
| `docker compose unpause` | Resume paused services | Lets containers that were frozen with pause continue. |
| `docker compose kill` | Force-stop services | Sends SIGKILL to the running containers instead of waiting for a clean shutdown. |
| `docker compose kill -s SIGINT` | Send another signal to services | |
| `docker compose rm` | Remove stopped service containers | Asks first unless -f is given; -s stops running containers beforehand and -v drops their anonymous volumes. |
| `docker compose create` | Create service containers | Prepares the containers without starting them; --build builds the images first. |
| `docker compose build` | Build service images | Run it after changing a Dockerfile or build folder; images are tagged project-service by default. |
| `docker compose build --no-cache` | Rebuild services without cache | Every build step runs again instead of reusing cached layers. |
| `docker compose pull` | Pull service images | Downloads the images the services refer to but starts nothing. |
| `docker compose pull db` | Pull the image of one service | |
| `docker compose pull --ignore-buildable` | Pull only prebuilt images | Skips services that have a build section, whose images would be built locally anyway. |
| `docker compose push` | Push service images | Uploads images you built locally to the registry and repository named in each image field. |
| `docker compose scale` | Scale services | Takes SERVICE=REPLICAS pairs; --no-deps keeps linked services from being started. |
| `docker compose wait` | Wait for services to stop | Blocks until the containers of the listed services exit; --down-project then takes the project down. |
| `docker compose watch` | Watch files and update services | Dedicated watch command that keeps sync and rebuild events apart from the application logs. |
| `docker compose -f compose.yaml -f compose.admin.yaml run backup_db` | Combine several Compose files | Files are merged in the order given, later ones overriding and extending earlier ones. |
| `docker compose -f ~/sandbox/rails/compose.yaml pull db` | Use a Compose file elsewhere | Lets you run the command from any directory instead of the project folder. |
| `docker compose -p my_project ps -a` | Set the project name | Overrides the default name, which comes from the directory holding the Compose file. |
| `docker compose --profile debug up` | Enable a profile | Adds the services assigned to the debug profile to those that have no profile at all. |

### Compose logs, shells and one-off commands

| Shortcut | Action | Description |
| --- | --- | --- |
| `docker compose ps` | List project containers | Shows each container of the project with its service, current status and ports. |
| `docker compose ps --all` | List stopped containers too | Includes exited containers and the ones left behind by docker compose run. |
| `docker compose ps --status=running` | Filter containers by status | Other accepted states include paused, restarting and exited. |
| `docker compose ps --format json` | List containers as JSON | |
| `docker compose logs` | Show service logs | Prints the output of all services, or only of those named; --no-log-prefix drops the name before each line. |
| `docker compose logs -f` | Follow the logs of all services | Keeps streaming new lines until you press Ctrl+C. |
| `docker compose logs -f web` | Follow one service | |
| `docker compose logs --since 42m` | Show recent logs only | Accepts a relative age like 42m or an absolute timestamp. |
| `docker compose logs --tail` | Show the last log lines | Give the number of lines wanted per container; the default is all. |
| `docker compose exec` | Run a command in a service | The Compose counterpart of docker exec: needs a running service container and allocates a TTY by default. |
| `docker compose exec web sh` | Open a shell in a service | No -it flags are needed, because exec is interactive with a terminal by default. |
| `docker compose exec redis redis-cli GET hits` | Run one command in a service | Executes inside the redis container that is already up; no new container is started. |
| `docker compose run` | Run a one-time command | Starts a new container for the service with your command in place of the configured one. |
| `docker compose run web bash` | Shell in a fresh service container | Service ports are not published for run containers, which avoids clashes with the running service. |
| `docker compose run --rm web python manage.py db upgrade` | Run a task and clean up | The container is deleted when the command finishes, even if the service has a restart policy. |
| `docker compose run --no-deps web python manage.py shell` | Run without linked services | Stops Compose from starting the services this one is linked to. |
| `docker compose run --service-ports web python manage.py shell` | Run with service ports mapped | Publishes the ports from the service definition, which run otherwise leaves closed. |
| `docker compose run -e DEBUG=1 web python console.py` | Run with an environment variable | The value applies to this one run and takes priority over the .env file. |
| `docker compose top` | List processes per service | Prints the processes running in each container of the project. |
| `docker compose stats` | Live resource usage per service | Streams usage figures for the project containers; --no-stream prints one reading and exits. |
| `docker compose events` | Stream container events | Reports events for every container in the project as they happen. |
| `docker compose events --json` | Stream events as JSON | Each event becomes one JSON object on its own line. |
| `docker compose images` | List images used by services | Covers the images of containers that have been created; -q prints IDs only. |
| `docker compose volumes` | List project volumes | Service names narrow the list, and -q prints volume names only. |
| `docker compose port` | Show a service port mapping | Give the private port to get the public one back; --protocol switches from tcp to udp. |
| `docker compose ls` | List Compose projects | Only running projects appear unless -a is added. |
| `docker compose ls -a` | List stopped projects too | |
| `docker compose config` | Render the resolved Compose file | Merges all -f files, fills in variables and prints the result; the project need not be running. |
| `docker compose config --images` | List the image names in a project | Prints one image name per line instead of the whole configuration. |
| `docker compose version` | Show the Compose version | The --short flag reduces the output to the bare version number. |
| `docker compose attach` | Attach to a service container | Connects your terminal to the main process of one service; --index picks a replica. |
| `docker compose cp` | Copy files to or from a service | One side is SERVICE:PATH and the other a local path or a dash; --index picks a replica. |
| `docker compose export` | Export a service filesystem | Writes a tar archive to STDOUT, or to the file given with -o. |
| `docker compose commit` | Save a service container as an image | The optional last argument names the repository and tag of the new image. |

### Compose conversion, publishing and alpha commands

| Shortcut | Action | Description |
| --- | --- | --- |
| `docker compose convert` | Render the canonical Compose model | Kept as a migration aid from docker-compose; docker compose config is declared as its alias. |
| `docker compose bridge` | Convert Compose files to another model | Parent command of the bridge tools; the conversion itself is docker compose bridge convert. |
| `docker compose bridge convert` | Generate Kubernetes manifests | Writes Kubernetes resources or Helm charts into the out directory unless -o names another. |
| `docker compose publish` | Publish a Compose application | Pushes the Compose file to an OCI registry under the given repository and tag. |
| `docker compose alpha dry-run` | Dry-run a command (experimental) | The global --dry-run flag of docker compose covers the same need. |
| `docker compose alpha scale` | Scale services (alpha) | |
| `docker compose alpha watch` | Watch files (alpha) | |

### System information and cleanup

| Shortcut | Action | Description |
| --- | --- | --- |
| `docker info` | Show daemon and host details | Reports the kernel version, how many containers and images exist and other facts about the installation. |
| `docker system info` | Show system information | Long form of docker info; -f formats the result with a template or as JSON. |
| `docker info --format '{{json .}}'` | Print system info as JSON | |
| `docker system df` | Show Docker disk usage | Summarises the space held by images, containers and local volumes, with the reclaimable share of each. |
| `docker system df -v` | Show disk usage in detail | Breaks the summary down to single images, containers and volumes. |
| `docker system events` | Stream daemon events | Prints container, image, volume and network events as they happen; docker events is the short alias. |
| `docker events --since '10m'` | Show recent events first | Starts with the events of the last ten minutes; with no --since only new events appear. |
| `docker events --filter 'container=test' --filter 'event=stop'` | Filter the event stream | Filters on different keys must all match, here one container and one event type. |
| `docker system prune` | Clean up unused objects | After a prompt, deletes stopped containers, unused networks, dangling images and unused build cache; volumes stay. |
| `docker system prune -a` | Prune all unused images too | Widens the image cleanup from dangling ones to every image that is not in use. |
| `docker system prune --volumes` | Prune anonymous volumes too | Adds anonymous volumes that no container uses to the cleanup; named volumes are kept. |
| `docker system prune -a --volumes` | Prune everything unused | The widest cleanup: all unused images plus anonymous volumes, on top of the default set. |
| `docker system prune --filter "until=24h"` | Prune objects older than a day | Only objects created more than 24 hours ago are removed. |

### Contexts and remote daemons

| Shortcut | Action | Description |
| --- | --- | --- |
| `docker context create` | Create a context | A context records how to reach one daemon, so the CLI can switch between engines. |
| `docker context create --docker host=unix:///var/run/docker.sock my-context` | Create a context for an endpoint | The --docker option sets the daemon address the new context will connect to. |
| `docker context create --from existing-context my-context` | Copy an existing context | Without --from the new context is based on the one currently in use. |
| `docker context ls` | List contexts | An asterisk marks the context that is active right now. |
| `docker context show` | Print the current context | The answer reflects DOCKER_CONTEXT or the --context option when either is set. |
| `docker context use` | Switch the default context | Saved in the CLI config file, so the change holds for every shell and session. |
| `docker context use default` | Return to the default context | |
| `docker --context my-context ps` | Use a context for one command | Affects only this invocation and leaves the default context as it was. |
| `docker context inspect` | Inspect contexts | Shows the endpoint and metadata of the named contexts; -f formats the output. |
| `docker context update` | Update a context | Changes the description or the Docker endpoint of an existing context. |
| `docker context export` | Export a context | Writes a file named after the context with the extension .dockercontext unless another name is given. |
| `docker context export my-context -` | Export a context to stdout | |
| `docker context import` | Import a context | Reads a file made by context export; a hyphen as filename takes it from stdin. |
| `docker context rm` | Remove contexts | Several names can be listed; a context that is in use needs -f. |

### Versions, help and other tools

| Shortcut | Action | Description |
| --- | --- | --- |
| `docker version` | Show client and server versions | Lists the version of each Docker component, whereas docker --version prints only the CLI version. |
| `docker --version` | Show the CLI version | A single line about the CLI itself, where docker version details every component. |
| `docker version --format '{{.Server.Version}}'` | Get the server version only | A template picks single values out of the version data, handy in scripts. |
| `docker run --help` | Show help for a command | Any command followed by --help prints its usage line and options. |
| `docker -H ssh://user@192.168.64.5 ps` | Use a remote daemon over SSH | The -H flag points this one command at another daemon socket; tcp:// addresses work the same way. |
| `docker pass` | Manage keychain secrets | Keeps secrets in the OS keychain for injection into containers; its subcommands are set, get, ls, rm and run. |
| `docker pass set GH_TOKEN=123456789` | Store a secret in the keychain | A container can then receive it through an se:// reference in an -e option. |
| `docker dhi` | Manage Docker Hardened Images | Plugin for browsing the hardened image catalog, mirroring images to an organisation and handling customizations. |

## Also See

- [Docker](https://docs.docker.com/get-started/) _(docker.com)_
