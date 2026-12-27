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
| Secondary | Green/teal       | TBD     |
| Accent 1  | Light orange     | TBD     |
| Accent 2  | Light green/teal | TBD     |
> Recommendations for the color palette are acceptable as long as the primary color stays the same.

## 2.2 Homepage design

1. **Topbar**: Always on the top of the screen
	- Left side: Organization logo with the acronym "F.A.C.T."
	- Center: Menu options ("About Us", "Youth Center", "Projects"(expands to "European Projects", "Local Projects"), "Bring Your Idea", "Contact Us")
	- Right side: language change button (greek/english)
2. **Title screen with logo**: 1st frame, split into two segments
	- Left segment: Title "F.A.C.T." and underneath the expansion of the acronym "Free Active Creative Team" as a subtitle with each word being in a separate line. The **animation** of the title is basically a slide from the left to the right, so the title appears on the screen. After the animation of the title finishes, then start the animation of the subtitle, which is the same thing, a slide of each individual word from the left to the right, in order so the next word appears after the previous one finishes. The complete animation shouldn't be too slow, we don't want to take forever in order fro the information to appear.
	- Right Segment: Consists of the organizations logo along with 3 buttons (Youth Center, Projects, Bring Your Own Idea). The logo is placed inside a bubble (that is clickable) and is the biggest one. The other 3 buttons are also designed as smaller bubbles that are places along the perimeter of the circle aka the biggest bubble with the logo. The **animation** of the bubbles is a pop up on the screen, just like real bubbles appear.
	- Purpose of separation in segments: We separate the title and the logo in 2 segments so in the case of scaling for a much slimmer screen, for example, a smartphone screen. The order of the segments in horizontal orientation is *left on top of right* (applies to all two segment sections).
	- Design notes: use the primary color for the title, black for the subtitle, primary+secondary color for the bubbles and accent 1 for the background.
3. **"About Us" section**: 2nd frame, you need to scroll to get there, split into two segments
	- Left segment: "About Us" as a side-title on the left and some info about the organization in text.
	- Right segment: A cycling photo frame. The classic photo frame where pictures are placed in a line with two arrows on each end and the center pic being bigger as in "focus mode". The frame every few seconds cycles to the next picture and that is the sole animation for this element.
	- Design notes: The background uses the secondary color and the font of this section uses accent 1 color so it can be easily visible (also to meet WCAG accessibility standards).
4. **"Bring Your Idea" section**: 3rd frame, again you need to scroll further to get there.
	- This section consists of a classic site form, details are found in the corresponding file [[ideas-form]], not here.
5. **"Contact Us" section**: 4th frame, you need scroll again.
	- Consists of a `Google Maps` embed with the location of the Youth Center. Below the map is the actual address of the place and below the address there is sub-note specifying on which metro stop you should get off to walk there. Next to the map is a link with the email of the organization (link is `mailto:<email>`) and bellow are the social media buttons with their designated icons (Facebook, Instagram, Tiktok).
6. **Footer**:
	- Final section, on the left corner it has the standard all rights reserved stamp and on the right there is a button "Scroll to the top" that brings you to the top of the page.

