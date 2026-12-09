import { useState, useRef, useEffect } from "react";

function isWeburl(value) {
    try {
        const url = new URL(value);
        return url.protocol === 'http:' || url.protocol === 'https:'
    }

    catch {
        return false;
    }
}

function canLoad(url) {
    return new Promise((resolve) => {
        const image = new Image();
        const timeout = setTimeout(() => finish(false), 10_000);

        function finish(loaded) {
            clearTimeout(timeout);
            image.onload = null;
            image.onerror = null;
            resolve(loaded);
        }

        image.onload = () => finish(true);
        image.onerror = () => finish(false);
        image.src = url;
    });
}