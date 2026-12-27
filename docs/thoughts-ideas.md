This project is a website for a Youth Organization that does Erasmus+ projects, local mobilities, training courses and takes part in various cultural activities that have to do with art and theater. The group is called “F.A.C.T.” an acronym for “Free Active Creative Team”.

# Website overview

On the website, you will be able to read info about the organization and its work, as well as view previous and upcoming projects (European and local projects), view photos or videos for each project. Also it will have links to all the social platforms of the organization and a dedicated page for the youth center of the organization where events, workshops, projects will take place. Also it will have a form "Bring Your Own Ideas" where visitors can share ideas for potential projects or events they want to see take place in the youth center (honestly this part is very open to anything).
# 1. Technical info

This website will be mostly static judging from the `Website Overview`. The only part where we will need a small backend is the "Bring Your Own Ideas" form.

The preferred **stack** is specified in [[stack]] markdown file under the `./docs` directory.

## 1.1 "Bring Your Own Ideas" Form
- The most convenient way to implement this is by using `Google Apps Script` that updates/adds-a-record to a `Google Sheet` and sends an email notification.
- This seems more usable for less technical users since the website will be handed over to the president of the organization. It will be much easier for them to read a `Google Sheet` rather than read a json file or something similar.

## 1.2 Hosting
- Cloudflare Workers (or Cloudflare Pages) with static assets connected to a Github repo.
- **Fallback Hosting**: in case I fail to host the site with Cloudflare due to major incompatibilities, I will be using `Github Pages`.

## 1.3 Handling assets (photos, videos etc)
- We will store photos and video assets in Cloudflare R2 for fast loading on the website (change this if there is a more efficient way to do that, for example using Astro's image optimization primitives)
- Since the website will be updated regularly, if there is a new project or event, and photos and videos will be most probably be added each time, I thought it would be better to store them in a database rather than inside the website's code under the `./assets` directory. (the `assets` directory will have static content, like the logo of the organization)

## 1.4 Newsletter (add later)
- Maybe in the future the organization will create a newsletter system, to update volunteers and members for new events or projects, so we have that in mind when developing this project in case we want to add that feature in the future.

## 1.5 CMS
- We will connect `Pages CMS` so we can provide a more *user-friendly* interface when managing the website's content, since the website will be handed over to the president of the organization.
- **Point of potential conflict**: if we stored all assets under the designated sub-directory `./assets`, it would be much easier to connect `Pages CMS`, but in this case `Cloudflare R2` seems like a better idea if we have a lot of photos. It is not that clear how we will connect these two. Maybe we will use an upload script to first upload all assets to the DB and then use the public bucket link to add them to the website. (make sure this workflow is resolved before development)

# 2. Website design and pages structure

## 2.1 Color palette

- The **primary color** is the main color found in the organization's logo. 
- The **secondary color** is a greenish/teal color that matches with the primary color while still making elements/fonts visible if used together (make sure it meets the accessibility standards). 
- The **accent colors** are basically lighter versions of the primary and secondary colors, can be used for backgrounds or elements that do not need a lot of accentuating.

| Type      | Color            | HEX     |
| --------- | ---------------- | ------- |
| Primary   | Orange           | #fea255 |
| Secondary | Green/teal       | #0f5a53 |
| Accent 1  | Light orange     | #ffe9d3 |
| Accent 2  | Light green/teal | #d9ece6 |

The secondary and accent values are the ones used in the draft design. The dark theme has its own sunset colors (sienna, plum, cocoa, gold), see ADR-010 in [[decisions]].

> Recommendations for the color palette are acceptable as long as the primary color stays the same.

## 2.2 Homepage design

1. **Topbar**: Always on the top of the screen, as a floating panel with rounded corners (white, or dark brown in the dark theme). It lines up with the edges of the content and the page scrolls behind it. In the top right corner, at the same height, there is a switch between the light and the dark theme (ADR-010 in [[decisions]]), and next to it a button that turns the animations off for slow devices, with the tooltip "The site is laggy? Turn off animations" (translated in Greek). On phones that button is in the menu.
	- Left side: Organization logo with the acronym "F.A.C.T."
	- Center: Menu options ("About Us", "Youth Center", "Projects" (on hover it expands to "All projects", "European projects", "Local projects", on click it opens all projects), "Workshops", "News", "Contact Us", "Bring Your Idea")
	- Right side: language change button (greek/english)
2. **Title screen with logo**: 1st frame, split into two segments
	- Left segment: the title "Free Active Creative Team" with each word on a separate line, and a short text about the organization under it. The **animation**: the initials F, A, C, T slide in first, then each word slides out of its letter, from the left to the right. It takes about a second and a half, so nobody waits for the information.
	- Right segment: the logo in a large circle (that is clickable), and under it a small note, "Scroll for more info". The **animation**: the circle pops up on the screen. (The first ideas also had 3 buttons here, see ADR-009 in [[decisions]].)
	- Logo graphic (changed on 2026-12-27, see ADR-009 in [[decisions]]): the van of the logo is not shown alone on white. It drives through a small illustrated landscape that fills the circle: a sun, hills, cypress trees, white houses, a road and flowers. The van keeps the exact lines of the logo, with colored windows, tires and headlights. It drives in when the page opens. When the theme changes, the picture spins like a globe until it is night (or day again). At night there is a moon with stars, the van's windows are lit and both headlights are on.
	- Purpose of separation in segments: We separate the title and the logo in 2 segments so in the case of scaling for a much slimmer screen, for example, a smartphone screen. The order of the segments in horizontal orientation is *left on top of right* (applies to all two segment sections).
	- Design notes: the primary color for the background, black for the title and text. In the dark theme: burnt sienna for the background, cream for the text.
3. **"About Us" section**: 2nd frame, you need to scroll to get there, split into two segments
	- Left segment: "About Us" as a side-title on the left and some info about the organization in text.
	- Right segment: A cycling photo frame. The classic photo frame where pictures are placed in a line with two arrows on each end and the center pic being bigger as in "focus mode". The frame every few seconds cycles to the next picture and that is the sole animation for this element. The photo frames are straight, with slightly rounded corners.
	- Design notes: The background uses the secondary color and the font of this section uses accent 1 color so it can be easily visible (also to meet WCAG accessibility standards). In the dark theme the background is plum.
4. **"Bring Your Idea" section**: 3rd frame, again you need to scroll further to get there.
	- This section consists of a classic site form, details are found in the corresponding file [[ideas-form]], not here.
5. **"Contact Us" section**: 4th frame, you need scroll again.
	- Consists of a `Google Maps` embed with the location of the Youth Center (it loads when the visitor presses "Show the map", see ADR-008 in [[decisions]]). Below the map is the actual address of the place and below the address there is sub-note specifying on which metro stop you should get off to walk there. Next to the map is a link with the email of the organization (link is `mailto:<email>`) and bellow are the social media buttons with their designated icons (Facebook, Instagram, Tiktok).
6. **Footer**:
	- Final section, on the left corner it has the standard all rights reserved stamp and on the right there is a button "Scroll to the top" that brings you to the top of the page.

