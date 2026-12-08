# Free contact form that emails only you (Google Apps Script)

No form service, no signup. It runs inside YOUR Google account and emails YOUR Gmail.
Free limit: roughly 100 emails/day for a normal Gmail account (plenty for a portfolio).

1. Go to script.google.com, signed in as shaikmohammadjunaid18@gmail.com. Click **New project**.
2. Delete the sample code, paste this, and save:

```js
function doPost(e) {
  var p = e.parameter || {};
  if (p.website) return ContentService.createTextOutput("ok");   // spam trap field filled: ignore
  var name = String(p.name || "").slice(0, 100);
  var email = String(p.email || "").slice(0, 200);
  var msg = String(p.message || "").slice(0, 5000);
  if (!name || !email || !msg) return ContentService.createTextOutput("missing");
  MailApp.sendEmail({
    to: "shaikmohammadjunaid18@gmail.com",
    replyTo: email,
    subject: "Portfolio message from " + name,
    body: msg + "\n\nFrom: " + name + " <" + email + ">"
  });
  return ContentService.createTextOutput("ok");
}
```
3. Click **Deploy -> New deployment -> type: Web app**. Set **Execute as: Me** and **Who has access: Anyone**. Click Deploy and approve the permission prompts (Advanced -> Go to project).
4. Copy the **Web app URL** (ends in `/exec`).
5. In `content/profile.js` set `contactEndpoint: "PASTE_URL_HERE",`.
6. Save, commit, push, merge. Send yourself a test message from the live site and check your inbox (also Spam the first time).

If you change the script later, use **Deploy -> Manage deployments -> Edit -> New version**; the URL stays the same.
Not on the list: if you'd rather have zero services, leave `contactEndpoint: ""`. The site then shows only your email link.
