const Shell=({children,...props})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" width={props.size||16} height={props.size||16} aria-hidden="true">{children}</svg>;
export const Instagram=props=><Shell {...props}><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".7" fill="currentColor"/></Shell>;
export const Facebook=props=><Shell {...props}><path d="M14 21V13h3l.5-4H14V7c0-1.3.4-2 2-2h2V1.5A22 22 0 0 0 15 1c-3 0-5 1.8-5 5v3H7v4h3v8"/></Shell>;
export const Youtube=props=><Shell {...props}><rect x="2" y="5" width="20" height="14" rx="4"/><path d="m10 9 5 3-5 3Z" fill="currentColor" strokeWidth="1"/></Shell>;
