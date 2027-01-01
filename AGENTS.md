# Portfolio
Amisha's portfolio, live at https://amisha-0709.vercel.app: a two-deck DJ console where each project is a record with a short film and its own song.
[README.md](README.md) says what each file holds.

## Product
- **For:** people who may hire Amisha or work with them. In a minute they should know what Amisha does, see proof, and find a way to get in touch.
- **Must do well:** each project shows the problem, how it was solved and the result. Film, song, title, cover and record always belong to the
  same project. It works on a phone, and without sound.
- **Won't do:** autoplay sound, collect visitors' data, or need a server.
- **Never invent content.** Every number, role, date and result comes from Amisha or from the project's own repository. Say who built it:
  team work, class work and prototypes are named as such.

## Design
- It should look like a real club console at night: one dark room, light from the decks, big type. Not a template, no row of feature cards.
- Analyst is the left deck and blue, Builder is the right deck and red. The colours are the variables at the top of `index.html`. The font is Archivo.
- Plain words and short sentences, in the first person.
- One thing moves at a time: the deck that is heard. With "reduce motion" on, nothing plays by itself.

## Security
- **The repository and the site are public.** No phone number, no key, and nothing internal from Dell or another employer in any file.
- **Music comes only from SoundCloud's own player, from the artists' or labels' official uploads.** Never copy a song into the project, and never use
  SoundCloud's internal keys.
- The page talks to SoundCloud and Google Fonts, and to nobody else. Adding another service is for Amisha to decide.
- **Not a concern:** there is no login, no database and no visitor data.

## Commands
There is no build step, and the site needs no packages. Only the check needs Node 18 or newer and a browser:
- `npm install --no-save playwright@1.63.0`, then `npx playwright install chromium`: once
- `node tests/site.test.cjs`: checks everything, about 20 seconds
- `node tests/site.test.cjs <address>`: the same on a site that is already up, like a preview
- `npx http-server`: look at it yourself

## Check your work
`node tests/site.test.cjs` serves the site, opens it in a real browser and uses it: it enters with sound, jumps in a film, waits for the next project,
opens every record and every recording, and looks at it on a phone. Working means: the last line is `ALL GOOD`. A silent stand-in plays the songs, so it
can't tell whether a song still exists on SoundCloud, nor how the site looks or sounds: open it yourself for that, on a laptop and on a phone.

- What you add or fix gets its own step in that check.
- It holds these rules:
  1. No music before the visitor asks for it, and pause stops the film and the song.
  2. One project plays at a time, with its own song, and a jump in the film moves the song too.
  3. When a film ends, the next project starts by itself.
  4. Every project has its film, title, label, cover, song and recording, and no file is missing.
  5. Everything fits on a phone. No phone number is in the site, and it talks to nobody but SoundCloud and Google Fonts.

When it fails, fix the cause and run it again. Never skip, delete or loosen a check to make it pass.

## How we work
- **One agent leads:** the one the person talks to. It cuts the work into tasks, hands them on where that helps, follows each to the end and
  answers for the result.
- **The roles are kept apart.** No agent holds two of them for the same change.
- **One task, one fresh session,** on its own branch in its own worktree. The parts of one feature join its branch at once. The review and
  the full check run once, before that branch goes to main.
- **Fix the cause.** A bug fix comes with a test that failed before it. When the same kind of problem shows up twice, change the design
  instead of patching it again. Never skip, delete or loosen a test to make it pass.
- **A second agent, in a fresh session that didn't write the change, reviews it before it merges,** a small fix included. It looks for what
  breaks, not for style. A change to what "Security" protects gets two reviewers.
- **After you open a pull request,** read failed checks and comments, fix the cause, and go on until it is through.
- **Amisha decides every merge.** A merge or push to `main` is live within a minute or so. Bring a green check, the preview's address and a review
  with nothing open, and ask for the yes.
- **A reviewer looks first for** a claim nobody can back up, a film and a song that drift apart, sound that starts unasked, something that
  breaks on a phone, and anything private. Style is not a finding.
- **What the person agreed stays agreed.** Don't ask twice, and don't narrow or delay it without saying so.
- The last message about every change ends with one of these lines: `Reviewed by: <which agent, and what it found>` or `Not reviewed`.
- When a person corrects you, a review finds a real problem, or a check fails for a reason you should have known, add the missing fact to
  the file it belongs in, in the same pull request.

## The factory
`factory/` says how this team is set up. Read your role's page, and follow the page of the work that fits. Give what you hand on the result
wanted, what is left out and how to check it.
- `factory/roles/`: one page for each role, with what it does and never does
- `factory/workflows/`: one page for each kind of work, with its steps, who does each, and where a person comes in

It can be changed: another role, another order, another place where a person decides. To do that:
1. Read `npx --yes --allow-git=root github:AgentlyLabs/openfactory#v1.35.0 guide factory`: it says what a page can hold.
2. Change the page, or add one.
3. Run `npx --yes --allow-git=root github:AgentlyLabs/openfactory#v1.35.0 setup`, which adds the agent files a new role needs.
4. Run `npx --yes --allow-git=root github:AgentlyLabs/openfactory#v1.35.0` and repair what it finds about `factory/`. Only when that is nothing is the change done.

## Ask first
Reading, tests, edits in this project and branches go without asking. Ask before you:
- merge or push to `main`
- change a fact about Amisha: a job, a date, a number, a result, a contact
- add a service, a tracker or anything that costs money
- delete a project, a film or a recording, or change who has access
