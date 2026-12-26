/** Omul a cerut mai puțină mișcare în setările sistemului. */
export const calm = () => typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches
