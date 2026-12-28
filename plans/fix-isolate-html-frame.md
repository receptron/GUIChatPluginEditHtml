# Generated pages can read the host application's data

Issue: #40

## Problem

The generated page is shown in an iframe with `sandbox="allow-scripts allow-same-origin"`. Together these give the page the origin of the host application, so its scripts can read the application's storage and call its API as the user.

Reproduced in Chromium with the built package: a script in the page read a value from the host's `localStorage`.

## Change

Remove `allow-same-origin`. Scripts in the page still run, but separately from the host.

A test renders the view and checks the exact list of permissions.
