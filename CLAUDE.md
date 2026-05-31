# Claude Code Context: Subtitle Studio

Read this file first before changing the app. Continue from the current project state and avoid removing existing features while fixing or adding new ones.

## Project

Subtitle Studio is a web app and local desktop workflow for creating Premiere Pro-ready subtitles from uploaded audio/video or recorded voice. It uses AssemblyAI for transcription, generates editable SRT captions, supports Hindi to Hinglish workflows, saves recent work, and includes account/settings/history/tutorial pages.

Main project folder:

```text
E:\AgentHub\projects\subtitle-studio
```

Production URL:

```text
https://subtitle-studio-app.vercel.app
```

Old Vercel domain redirects to the new one:

```text
assemblyai-srt-app.vercel.app -> subtitle-studio-app.vercel.app
```

## Important Files

```text
server.js                 Express backend and Vercel server entry
public/index.html         Main app HTML
public/app.js             Frontend logic
public/styles.css         Main responsive styling, dark/light themes
public/app-logo.png       Original Subtitle Studio logo
premiere-plugin/          Separate Premiere Pro plugin skeleton
api/                      Vercel API wrapper files if present
supabase/                 Supabase related files if present
data/                     Local fallback runtime data
uploads/                  Local temporary uploads
```

Design references from Google Stitch are important. Do not guess from screenshots if these are available:

```text
E:\DESIGN.md
E:\stitch_subtitle_studio_workflow_tool.zip
E:\stitch_subtitle_studio_workflow_tool (1).zip
E:\stitch_subtitle_studio_workflow_tool (2).zip
```

The user wants a close 1:1 feel from the Stitch designs for desktop and mobile, while preserving all real app features.

## Environment Variables

Never hardcode or display secrets. Use environment variables only.

Required or important:

```text
ASSEMBLYAI_API_KEY              App-managed AssemblyAI key, server-side only
APP_BASE_URL                    https://subtitle-studio-app.vercel.app
GOOGLE_CLIENT_ID                Google OAuth client ID
GOOGLE_CLIENT_SECRET            Google OAuth client secret
SUPABASE_URL                    Supabase project URL
SUPABASE_SERVICE_ROLE_KEY       Server-only Supabase service role key
```

Optional:

```text
OPENAI_API_KEY                  Cloud Hinglish conversion if enabled
KV_REST_API_URL                 Optional KV/Upstash fallback
KV_REST_API_TOKEN               Optional KV/Upstash fallback
AWS_BEDROCK_API_KEY             Bedrock long-term API key (Bearer token) for DeepSeek V3.2 Hinglish conversion
AWS_BEDROCK_REGION              AWS region for Bedrock (default: ap-south-1). DeepSeek V3.2 endpoint: bedrock-mantle.{region}.api.aws/v1
OPENROUTER_API_KEY              OpenRouter key, used as fallback when Bedrock is not configured or fails
```

Hinglish conversion priority:
1. AWS Bedrock DeepSeek V3.2 if AWS_BEDROCK_API_KEY is set (paid, fast, reliable)
2. OpenRouter free models cascade (Gemma 4, Nemotron 3, DeepSeek V4 Flash, Gemma 3) if OPENROUTER_API_KEY is set

Google OAuth redirect URL:

```text
https://subtitle-studio-app.vercel.app/api/auth/google/callback
```

## Backend Notes

`server.js` handles:

- Static serving from `public`
- AssemblyAI upload/transcription
- Large file chunk upload
- Video/audio extraction using FFmpeg
- Optional noise reduction before transcription
- Hindi/Hinglish conversion options
- Email/password auth
- Google OAuth auth
- Profile picture and profile update
- Account deletion
- Transcript and voice history storage
- Feedback and bug report storage
- Supabase account sync when configured
- KV/Upstash or local JSON fallback when Supabase is unavailable
- Redirect from old app domain to the new Subtitle Studio domain

Account/data storage priority:

1. Supabase `app_kv` when `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` exist.
2. KV/Upstash if configured.
3. Local JSON fallback for local development.

## Current Features To Preserve

- App name is `Subtitle Studio`.
- Use original logo from `public/app-logo.png` in desktop and mobile.
- Top-left logo/title returns to editor/home.
- Desktop tabs: Editor, Transcription, Voice Over, Tutorial, Account.
- Mobile/narrow-width bottom tabs must be visible for changing pages.
- Settings must be accessible even when signed out.
- Sign-in icon/button should only show when signed out.
- Profile photo should only appear in Account when signed in, not in Settings.
- Account page allows editing name, email, preferences, and account deletion.
- Settings include API key mode, theme, captions defaults, privacy options.
- AssemblyAI API modes:
  - App managed key: free for now, server-side, browser does not see the key.
  - User/custom key: paid by user/provider, can optionally be remembered locally.
- Upload supports audio and video. Video should extract audio automatically.
- Optional background noise reduction below upload.
- Voice recording:
  - One button for start/stop recording.
  - Up to 5 current recordings under recording controls.
  - Delete option for recordings.
  - Red recording dot animation must persist while recording, not only on hover.
- Voice Over history:
  - Save latest recordings, max 10.
  - Waveform should be based on actual audio peaks when possible.
  - Play action changes to pause/active state while playing.
  - Playback progress/header should show current time moving through total duration.
- Transcription history:
  - Save latest transcripts, max 10.
  - History rows should clamp script preview so text does not collide at any window size.
- Captions:
  - Default language is Auto detect.
  - Fixed words per subtitle supports 2 to 20.
  - Smart caption cap supports 1 to 5 words.
  - Smart captions should follow sentence flow and give long/hard/important words their own subtitle when useful.
  - `Make reel captions from word timestamps` exists.
  - Toggle exists for keeping English words in Latin/English instead of Devanagari when Hindi output contains English words.
  - Short subtitle timing gaps can be extended up to 3 seconds so captions do not disappear between nearby words.
- Accuracy settings and Hinglish settings are separate.
- Hinglish settings alone has the Beta label.
- `Convert Hindi output to Hinglish` belongs inside Hinglish settings.
- Hindi/Hinglish workspace appears after transcription and using the fix-Hinglish workflow.
- ChatGPT/Claude buttons copy the SRT plus prompt and open the chosen LLM.
- User can paste returned Hinglish SRT in the Hindi/Hinglish popup/workspace and apply it.
- Transcript output is editable through a popup.
- Subtitle/SRT output has an edit option.
- Raw transcript and SRT outputs both have delete options.
- Download SRT should work on desktop and iOS/mobile. iOS may need share sheet or new-tab fallback.
- Generate SRT uses an AI generation style icon, not a download icon.
- Generate SRT must remain easy to access without blocking scrolling or covering inputs awkwardly.
- Feedback/report bug footer exists and feedback popup appears after SRT download.
- Dark green cinematic glass design is the main look.
- Light mode is integrated from the Stitch light-mode zip and should remain usable.
- No horizontal scroll on desktop, mobile, settings modal, account modal, or narrow desktop windows.

## Responsive Rules

The app must work at:

- Full desktop width
- Narrow desktop window
- Tablet width
- Phone width
- iOS Safari / Brave style browser bars

Important checks:

- `document.documentElement.scrollWidth` should not be larger than `clientWidth`.
- Settings modal should fit the viewport and not require left-right scrolling.
- Mobile checkboxes/toggles should remain square and aligned.
- Mobile/narrow desktop should show bottom navigation tabs.
- Output preview should show transcript and SRT from the top, not only near the bottom.
- Fix Hindi to Hinglish panel/popup must not collapse into one-letter vertical text.
- On desktop app-like tabs, left sidebar/navigation should stay fixed while the main/right pane scrolls.
- The feedback footer must remain reachable from scrollable tabs.

## UI Direction

Use `E:\DESIGN.md` and the Stitch zip files as source references.

General style:

- Dark cinematic studio UI
- Emerald/green accent
- Glass panels, subtle borders, compact professional editor workflow
- SF Pro style feel if available, otherwise system font fallback
- Small helper text italic
- Icons/symbols where possible instead of written labels in cramped areas
- No messy stacked controls
- Desktop and mobile should feel like the same product

## Verification Commands

Run from:

```text
E:\AgentHub\projects\subtitle-studio
```

Syntax checks:

```powershell
node --check public\app.js
node --check server.js
```

Run local server:

```powershell
$env:PORT='3100'; node server.js
```

Local app:

```text
http://localhost:3100
```

Useful manual browser checks:

- Open editor.
- Upload a small audio file and Generate SRT.
- Confirm raw transcript and SRT are visible.
- Edit transcript, save, confirm SRT updates.
- Edit subtitles, save, confirm SRT updates.
- Delete raw transcript and SRT outputs.
- Use Fix Hindi to Hinglish, confirm popup/workspace appears and does not change output layout.
- Check mobile width and no horizontal scroll.
- Check Account page and Settings modal.
- Check Voice Over recording/playback UI.
- Check Tutorial page and footer reachability.

Deploy:

```powershell
npx vercel deploy --prod --yes
```

If deployment creates a generated URL, alias it to the clean domain:

```powershell
npx vercel alias set <deployment-hostname> subtitle-studio-app.vercel.app
```

Do not deploy unless the user explicitly asks.

## Last Known Good Verification

These were previously checked successfully:

- `node --check public\app.js`
- `node --check server.js`
- Local transcription using app-managed AssemblyAI key returned transcript and SRT.
- Live transcription on `https://subtitle-studio-app.vercel.app/api/transcribe` returned transcript and SRT.
- Local account delete API removed a test user and prevented login afterward.
- Mobile/narrow desktop had no horizontal scroll after recent fixes.
- Account hash route opened the Account page.
- Top-left brand click returned to editor/home.
- Latest production deployment was aliased to `subtitle-studio-app.vercel.app`.

Recent local-only note:

- Footer scroll behavior was adjusted locally so Tutorial, Transcription, Voice Over, and Account can reach the feedback footer while side navigation stays fixed. Verify before deploying.

## AWS Bedrock / Claude Code Notes

The user has AWS Bedrock configured from Roo Code/Claude Code.

Best AWS region for India:

```text
ap-south-1  Asia Pacific (Mumbai)
```

Try `ap-south-2` Hyderabad only if needed and if required models are available.

Recommended Bedrock models for coding:

- Best daily coding balance: Claude Sonnet 4.5
- Best quality if available and cost is acceptable: Claude Opus 4.7
- Cheap/fast tasks: Claude Haiku 4.5 or Amazon Nova Lite/Micro

Model access must be enabled in the same Bedrock region selected in Roo/Claude Code.

## Suggested Claude Code Opening Prompt

Use this as the first message in Claude Code:

```text
Read CLAUDE.md first. Continue the Subtitle Studio app from the current codebase. Do not remove existing features. Use E:\DESIGN.md and the Stitch zip files as design references for any UI work. Keep secrets in environment variables only. Before deploying, run syntax checks and verify the core Generate SRT flow locally or on the deployed URL. Do not deploy unless I explicitly ask.
```

## graphify

This project has a knowledge graph at graphify-out/ with god nodes, community structure, and cross-file relationships.

Rules:
- For codebase questions, first run `graphify query "<question>"` when graphify-out/graph.json exists. Use `graphify path "<A>" "<B>"` for relationships and `graphify explain "<concept>"` for focused concepts. These return a scoped subgraph, usually much smaller than GRAPH_REPORT.md or raw grep output.
- If graphify-out/wiki/index.md exists, use it for broad navigation instead of raw source browsing.
- Read graphify-out/GRAPH_REPORT.md only for broad architecture review or when query/path/explain do not surface enough context.
- After modifying code, run `graphify update .` to keep the graph current (AST-only, no API cost).
