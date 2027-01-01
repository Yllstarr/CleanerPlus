# Cleaner+ — Internet and Web Technologies project

A standalone, original demonstration website for a cleaning company. Built using
HTML5, CSS3, Bootstrap 5.3.3 and vanilla JavaScript. No build tools or server are
required to open the website.

## 01. Open the project

1. Extract the ZIP file into a normal folder.
2. Open the CleanerPlus folder in Visual Studio Code.
3. Double-click index.html to view the home page in a browser.
4. Optionally, use a local web server while editing.
5. Keep the folders and filenames intact so the relative file paths work.

Bootstrap, fonts, photos and a silent MP4 slideshow are bundled
locally. No CDN or internet connection is needed for ordinary browsing.

## 02. Files and pages

| File | Purpose |
| --- | --- |
| index.html | Homepage, services and the booking process |
| about.html | Company concept and Bootstrap values tabs |
| services.html | Filterable cleaning service cards |
| residential.html | Residential cleaning description and checklist |
| office.html | Office cleaning description and checklist |
| windows.html | Window cleaning description and checklist |
| pricing.html | Responsive table and price calculator |
| gallery.html | Filterable photography, carousel and video |
| faq.html | Bootstrap FAQ accordion |
| contact.html | Locally validated contact form |
| css/style.css | All readable, custom CSS, with numbered sections and property comments |
| css/bootstrap.min.css | Unmodified Bootstrap 5.3.3 vendor stylesheet |
| js/script.js | All readable custom JavaScript with numbered comments |
| js/bootstrap.bundle.min.js | Unmodified Bootstrap and Popper vendor library |
| images/ | Photographs from Pexels and Unsplash |
| videos/ | Local 15-second silent photo slideshow |
| fonts/ | DM Sans and Fraunces, plus its license |

Only the third-party Bootstrap distribution files are minified. Custom HTML,
CSS and JavaScript are intentionally expanded and commented for learning.

## 03. Course checklist

- Ten individual HTML pages, with navigation between all ten.
- HTML5, CSS3, Bootstrap 5 and vanilla JavaScript only.
- Custom CSS in the external style.css file.
- Every page uses body id="cleaner-plus".
- Images, video, headings, hyperlinks, unordered lists, forms and a table.
- Bootstrap containers, rows and responsive columns.
- Locally bundled DM Sans and Fraunces fonts (not the default browser font).
- All custom CSS class names use the ym- prefix (assumed developer initials).
  Bootstrap's existing class names are not renamed.
- Original project structure, styling, copy and curated stock photography.
- Ready to upload to GitHub Pages. A private preview is hosted separately.

## 04. Interactive features

* Navbar and dropdown: Bootstrap collapse and dropdown components.
* Booking: Bootstrap modal, required inputs, email validation and a date that
  cannot be in the past. Service detail buttons preselect the relevant service.
* Contact: HTML required-field and email validation; JavaScript prevents
  submission and shows a Bootstrap confirmation alert.
* Filters: a data-filter attribute on buttons matches the data-category
  attribute on items; JavaScript adds/removes Bootstrap's d-none class.
* Price calculator: JavaScript multiplies the chosen service's example rate
  by the quantity and displays the result in euros.
* Gallery: images can be filtered; carousel is controlled with previous and
  next buttons; local HTML5 video has browser playback controls.
* FAQ: Bootstrap accordion expands and collapses answers.
* About: Bootstrap tabs switch between mission, quality and care.
* Back-to-top: finds the scroll position and shows a button after 350 pixels.

## 05. How to explain the code in a project defense

- HTML structures the page: header, nav, main, section, article and footer.
- CSS selectors identify elements to style. A class can be reused; an ID should
  be unique in each page. Every custom class uses the prefix ym-.
- The box model is the element's content, padding, border and margin.
- Bootstrap's grid uses containers, rows and columns. Classes such as
  col-lg-4 put three equal cards per row on large screens; on smaller screens
  the layout naturally stacks.
- Media queries alter the spacing and text size at smaller widths.
- JavaScript selects elements using getElementById or querySelectorAll. An
  event listener reacts to a click, change, scroll or form submission.
- event.preventDefault() stops a demo form from refreshing the page or
  transmitting information.
- A data attribute holds a category or service name used by JavaScript.
- The calculator uses Number() to convert input strings into numbers and
  toFixed(2) to display currency with two decimal places.
- Bootstrap's data-bs-* attributes connect buttons to its components.

Study the numbered comments in style.css and script.js first, then open each
HTML file and match the page sections to the code.

## 06. Photography and licenses

The photos are illustrative stock images. They do not represent specific customers or staff.
Each link points to the source photograph. The silent slideshow uses linen, kitchen, shelves, meeting-room, glass and sunlit-windows in that order.

| Local file | Photo source | Usage terms |
| --- | --- | --- |
| living-room.jpg | https://images.unsplash.com/photo-1600210492493-0946911123ea | https://unsplash.com/license |
| meeting-room.jpg | https://images.unsplash.com/photo-1497366811353-6870744d04b2 | https://unsplash.com/license |
| sunlit-windows.jpg | https://images.unsplash.com/photo-1600573472591-ee6b68d14c68 | https://unsplash.com/license |
| lounge.jpg | https://images.unsplash.com/photo-1600210492486-724fe5c67fb0 | https://unsplash.com/license |
| workplace.jpg | https://images.unsplash.com/photo-1497366754035-f200968a6e72 | https://unsplash.com/license |
| kitchen.jpg | https://images.pexels.com/photos/1080721/pexels-photo-1080721.jpeg | https://www.pexels.com/license/ |
| glass.jpg | https://images.pexels.com/photos/4239146/pexels-photo-4239146.jpeg | https://www.pexels.com/license/ |
| linen.jpg | https://images.pexels.com/photos/4108801/pexels-photo-4108801.jpeg | https://www.pexels.com/license/ |
| cleaner.jpg | https://images.pexels.com/photos/4107117/pexels-photo-4107117.jpeg | https://www.pexels.com/license/ |
| shelves.jpg | https://images.pexels.com/photos/4107115/pexels-photo-4107115.jpeg | https://www.pexels.com/license/ |
| cloth.jpg | https://images.pexels.com/photos/4108712/pexels-photo-4108712.jpeg | https://www.pexels.com/license/ |
| floor.jpg | https://images.pexels.com/photos/4107284/pexels-photo-4107284.jpeg | https://www.pexels.com/license/ |
| soap.jpg | https://images.pexels.com/photos/4107120/pexels-photo-4107120.jpeg | https://www.pexels.com/license/ |
| polish.jpg | https://images.pexels.com/photos/6197124/pexels-photo-6197124.jpeg | https://www.pexels.com/license/ |
| team.jpg | https://images.pexels.com/photos/6197121/pexels-photo-6197121.jpeg | https://www.pexels.com/license/ |

Bootstrap 5.3.3 uses the MIT license (BOOTSTRAP-LICENSE.txt).
Fraunces and DM Sans are bundled under the SIL Open Font License. Both notices are in fonts/.

## 07. Publish on GitHub Pages

1. Create a GitHub repository using your own account (for example,
   cleaner-plus).
2. Upload the contents of the CleanerPlus folder to the repository root.
   The root must contain index.html, css/, js/, images/, videos/ and fonts/.
3. Open the repository Settings and choose Pages.
4. Under Build and deployment, choose Deploy from a branch.
5. Choose the main branch and / (root), then save.
6. Wait for GitHub to finish deploying. Open the published URL from the Pages
   settings, check all ten pages and submit the URL and source code as required.

## 08. Important notes

This is a university demonstration website, not an active cleaning business.
The example rates (€35 per residential visit, €45 per office visit, €5 per
window) are assumptions for illustrating the calculator. Contact and booking
forms do not send email, save any customer information or create a real booking.
No business phone, email or location was invented. Replace the sample prices
and the ym- initials if necessary before public use.
