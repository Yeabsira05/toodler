// Here we can share nice color scheme, this first one is placeholder that can be changed.
// Basically shared colors belong here
// If needed, create another file for other shared constants, like some size or shit
export const periwinkle = '#CAE5FF';
export const createGreen = '#5CE65C';
export const deleteRed = '#FF2C2C';
export const editBlue = '#1591EA';

// basically, depending on how dark the background is, it picks if the text
// is white or black
export function getTextColor(backgroundColor: string): string {
    const hex = backgroundColor.replace('#', ''); // turns hex codes into strings without #
    const r = parseInt(hex.substring(0, 2), 16); // yeah so breaking down the hex, we get R G and B
    const g = parseInt(hex.substring(2, 4), 16); 
    const b = parseInt(hex.substring(4, 6), 16);
    const brightness = (r * 299 + g * 587 + b* 114) / 1000; // std formula, 0-255
    return brightness > 128 ? 'black' : 'white'; // depending on result, get text colour
    
}