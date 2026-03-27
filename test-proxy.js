const { fetch, ProxyAgent } = require('undici');

async function test() {
    const proxyUrl = process.env.https_proxy || 'http://127.0.0.1:7890';
    console.log('Testing proxy:', proxyUrl);

    const dispatcher = new ProxyAgent(proxyUrl);

    try {
        const response = await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-3-pro-preview:generateContent', {
            dispatcher,
            method: 'POST'
        });
        console.log('Status:', response.status);
        const text = await response.text();
        console.log('Body Preview:', text.substring(0, 200));
    } catch (e) {
        console.error('Proxy Test Failed:', e);
    }
}

test();
