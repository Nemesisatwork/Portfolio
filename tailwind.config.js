/** Settings for assets/tailwind.css. After using a class that is new to index.html, rebuild with:
 *  npx tailwindcss@3 -o assets/tailwind.css --minify
 */
module.exports = {
    content: ['./index.html'],
    darkMode: 'class',
    theme: {
        extend: {
            fontFamily: {
                sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
                serif: ['"Instrument Serif"', 'Georgia', 'serif'],
                mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
            },
            colors: {
                paper: '#F4F1EA',
                ivory: '#FAF8F3',
                stoneLine: '#DDD7CA',
                ink: '#151412',
                graphite: '#5C5850',
                vermilion: '#B8341A',
                terracotta: '#925022',
                terracottaDark: '#CB8049',
                charcoal: '#121110',
                carbon: '#1A1816',
                hairlineDark: '#2C2925',
                inkDark: '#F5F2EB',
                stoneMuted: '#9E988E',
                vermilionDark: '#F2613F',
            }
        }
    }
};
