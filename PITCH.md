# A note to the Cloudflare team

Hi Cloudflare team,

I run a set of sites on Cloudflare and I kept hitting the same small
frustration: there is no mobile app for the everyday account jobs.
Checking traffic after an alert, fixing one DNS record, purging the
cache during a deploy, flipping Development Mode. On a phone, all of
that means wrestling a desktop dashboard in a mobile browser.

So I built the app I wanted. It is called Cf-mobile. It is an original,
independent implementation against your public API v4, written with
React Native. Sign-in is an API token, stored only on the device in
the iOS Keychain or Android Keystore. From there it covers the core
loop a site owner actually repeats: the zone list as a home screen,
seven day traffic at a glance, full DNS create, edit and delete with
the proxy toggle, cache purge for everything or for specific URLs,
and the handful of zone settings people reach for most (SSL mode,
security level, cache level, Always Use HTTPS, Brotli, Development
Mode). It handles user tokens and account-owned tokens, which took
some care, because account tokens answer very differently on the
user endpoints.

It is open source under MIT, here:
https://github.com/intelligenceaxe/Cf-mobile

I am sending it your way for two reasons. First, I would genuinely
like your feedback, especially on anything you would want a third
party client to do differently. Second, if Cloudflare ever wants an
official version of this, the work is yours to take, adapt, or use as
a starting point, no strings attached. And if it earns me anything,
what I would love most is simple: a lifetime of Cloudflare usage for
my own sites. That would be the perfect ending to a project that
started because I like your product enough to build the missing
piece of it myself.

Thanks for building the platform, and for keeping the API open enough
that a customer could do this.

Jamie Lewis
