(function () {
    'use strict';
    var key = 'academia-color-mode';
    var root = document.documentElement;
    var system = window.matchMedia('(prefers-color-scheme: dark)');
    var mode = 'system';

    function valid(value) {
        return value === 'light' || value === 'dark' ? value : 'system';
    }

    function apply() {
        var dark = mode === 'dark' || (mode === 'system' && system.matches);
        root.setAttribute('data-color-mode', dark ? 'dark' : 'light');
        var control = document.getElementById('color-mode');
        if (control) control.value = mode;
    }

    try { mode = valid(window.localStorage.getItem(key)); } catch (error) {}
    // Runs before stylesheets and body rendering to avoid a light flash.
    apply();

    if (system.addEventListener) system.addEventListener('change', apply);
    else system.addListener(apply);

    window.addEventListener('storage', function (event) {
        if (event.key === key || event.key === null) {
            mode = valid(event.newValue);
            apply();
        }
    });

    document.addEventListener('DOMContentLoaded', function () {
        var control = document.getElementById('color-mode');
        if (!control) return;
        apply();
        control.addEventListener('change', function () {
            mode = valid(control.value);
            try {
                if (mode === 'system') window.localStorage.removeItem(key);
                else window.localStorage.setItem(key, mode);
            } catch (error) {}
            apply();
        });
    });
}());
