LOCALCONNECT PROJECT
====================

PROJECT FILES
-------------
index.html       Home page
services.html    Searchable service directory
provider.html    Dynamic provider profile (uses ?id=...)
about.html       About, project team, sample feedback and FAQ
contact.html     Contact form demonstration
login.html       Login form demonstration
signup.html      Signup form demonstration
privacy.html     Privacy information
terms.html       Terms of service
style.css        Shared responsive design system
script.js        Shared JavaScript functionality

HOW TO RUN
----------
1. Extract the ZIP file.
2. Keep all files in the same folder.
3. Open index.html in a browser.
4. For best development workflow, open the folder in VS Code and use Live Server.
5. All pages use style.css and script.js. Do not rename one without updating the HTML links.

IMPORTANT PROJECT NOTES
-----------------------
- This is a front-end student project using HTML, CSS and JavaScript.
- Login and signup validate form fields in the browser only. They do not create real accounts.
- Contact form validates the fields but does not send messages to an email or server.
- Provider records are demonstration listings. Their contact numbers are intentionally blank so you do not accidentally publish invented phone numbers.
- To add verified provider details, open script.js and edit the PROVIDERS array near the top. For each provider, update:
  id, name, category, categoryLabel, location, phone, description, serviceType, initials.
- Use a real phone number only after the provider has given permission. Add it in international format where possible, for example +91 followed by the verified number.
- Provider profile links are generated automatically using provider.html?id=provider-id.
- The website uses Google Fonts and sample Unsplash photos. An internet connection is needed for those external assets. The layout still works if they are unavailable.

BEFORE SUBMISSION
-----------------
1. Add actual provider details and verified phone numbers.
2. Test every navigation link and form.
3. Check the site on desktop and mobile.
4. If your faculty requires a real login database or contact form delivery, a backend service must be added. Do not describe the current demo forms as real authentication or message delivery.
