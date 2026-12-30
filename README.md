# Qnarra reader

One page that reads the moving code from the Qnarra phone app through this computer's camera, then gives back the text to copy.

It runs entirely in the browser. It doesn't save the text or send it anywhere, and the page's own security policy blocks it from connecting to other sites. The text is erased after 5 minutes or when the page closes.

After the first visit it also opens without internet: `sw.js` keeps a copy of the page itself, never the text.

`index.html` is a built file, so don't edit it here.
