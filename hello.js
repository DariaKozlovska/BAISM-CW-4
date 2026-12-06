Java.perform(function () {
    console.log("[*] Frida podlaczona do aplikacji");

    var MainActivity = Java.use('com.mobilesec.lab.MainActivity');
    MainActivity.onCreate.implementation = function (savedInstanceState) {
        console.log("[*] MainActivity.onCreate() zostalo wywolane!");
        this.onCreate(savedInstanceState); // wywolaj oryginalna implementacje
    };
});