# Staff guide — editing the Hillsview website

This guide is for the front desk and managers. You never need to touch code.

## Sign in

1. Open the editor link your developer gave you (it ends in `sanity.studio`).
2. Choose **Continue with Google** or sign in with the email that was invited.
3. If you were not invited, you cannot edit anything. Ask the owner to invite you.

## The home screen

1. **Rooms and prices** — add rooms, change prices, hide rooms.
2. **Contact details** — phone, WhatsApp, email, address, map, social links, check-in and check-out, policies.
3. **Announcement bar** — the message across the top of every page.
4. **Amenities** and **Nearby places**.
5. **Pages** — Home and Contact are fixed; other pages that appear in the menu live here.

## Preview before you publish

1. Open any page (or room) in the editor.
2. Click **Presentation** (the eye icon) at the top.
3. Use the device buttons at the top of the preview to switch between desktop and mobile.
4. Your changes appear in the preview as a draft. Nobody else sees them yet.

The preview link shows drafts only to a browser that has been through the preview sign-in from the editor. Publishing makes the change live.

## Change a room price

1. Go to **Rooms and prices** and click the room.
2. Change **Nightly price (naira)**. Use a whole number, for example `85000`.
3. Click **Publish**.
4. If you empty the price, the site automatically shows **Contact us for rates**.

## Add a room

1. Go to **Rooms and prices** → **Create new**.
2. Fill in the name, web address, description, price, sleeps, beds, size and features.
3. Add photos. Every photo needs a short description in the **Description of the photo** box.
4. Set **Order** (lower numbers appear first) and leave **Hide from the site** off.
5. Click **Publish**.

## Hide something (the usual choice)

1. Open the room, amenity, nearby place or page.
2. Turn on **Hide from the site** (or **Hide this page**).
3. Click **Publish**.
4. Hidden items disappear from lists, menus and links, with no empty space left behind.

To hide one section of a page, open the page, turn on **Hide this section** on that section, and publish.

## Reorder sections on a page

1. Open **Pages** and choose the page.
2. Drag a section by its handle up or down.
3. Click **Publish**.

## Create a new page

1. Go to **Pages** → **Create new**.
2. Give it a **Page title** and a **Web address** (lowercase words with hyphens, for example `good-to-know`).
3. Add sections with **Add item** and choose the section type.
4. Decide **Show in the menu** and the **Menu order**.
5. Click **Publish**.

Home and Contact cannot be deleted or removed from the menu.

## Announcement bar

1. Open **Announcement bar**.
2. Write the message and, if you like, add link text and a web address.
3. Set a start and/or end date. The bar hides itself outside those dates.
4. Click **Publish**. Leave the message empty to remove the bar.

## What happens when you press Publish

1. The change is saved as published content immediately.
2. The website rebuilds automatically. **Measured rebuild time: see the note below.**
3. You can tell the rebuild worked by reloading the live page after that time.
4. If the rebuild fails, the old site stays online. The developer gets an email from Netlify. Publish again; if it fails twice, contact the developer.

> Rebuild time is filled in after the first production deploy.

## Undo a mistake

1. **Fastest:** turn on **Hide** instead of deleting, then publish. Nothing is lost.
2. **Change it back:** edit the field to its old value and publish again.
3. **Recent versions:** use **Review changes** (the clock icon) on the document. On the free plan this history is short (about three days), so do not rely on it for long.
4. **Deleted by accident:** ask the developer to restore from the weekly backup. Deletions are not instantly undoable.

## Delete something

1. Prefer **Hide**. Deleting is permanent.
2. If you must delete, use **Delete permanently**. The editor checks whether other content still uses the item and blocks the delete if so.
3. Confirm the warning. Hidden or deleted items vanish from menus and links automatically.

## Room for guests and privacy

Never type guest names, phone numbers, payment details or private notes into the editor. The free Sanity plan has a public dataset and every editor is an administrator. Only publish information that may appear on the public website.

## Backups

A weekly export runs automatically and is kept for 90 days. The developer can restore it into a scratch dataset; ask them to do this if content is lost.
