Java.perform(function () {
    var RootDetector = Java.use('com.mobilesec.lab.RootDetector');

    RootDetector.isDeviceRooted.implementation = function () {
        console.log('[*] isDeviceRooted() wywolane -> wymuszam false');
        return false;
    };
});