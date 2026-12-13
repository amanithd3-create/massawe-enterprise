# Production plan

## Open-source generation
Recommended route: ComfyUI as the workflow server, with an open-source video model installed on a compatible GPU host. CogVideoX is one candidate; model choice must be checked against available VRAM, license and current model support before download.

## GitHub Actions role
GitHub Actions can validate the story, call a configured generation server, assemble outputs and retain artifacts. It does not supply a free dedicated GPU.

## Publishing
YouTube upload requires a Google OAuth consent flow and a channel-authorized token. TikTok publishing requires an approved app with Content Posting API access and user authorization. No upload should happen until the channel owner has authorized it and approved the finished video.

## First deliverable
Generate THE LAST NOOB as a 30-second 9:16 MP4, inspect the result, then request approval before publishing.
