export default function MessageInfo({message, type, onClose}:{message:string; type:string; onClose():void}){
    return <div className={type=="error" ? "error-banner":"info-banner"} role="alert">
        <svg className={type=="error" ? "error-icon":"info-icon"} xmlns="http://w3.org" viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>
        </svg>
        <span className={type=="error" ? "error-message":"info-message"}><strong>{type=="error"?"Error":"Info"}: </strong>
            {message}
        </span>

        <button id="close-alert-btn" onClick={()=> onClose()} className={type=="error"?"close-btn error_close":"close-btn info_close"} aria-label="Close alert">
            <svg xmlns="http://w3.org" viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
            <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>
            </svg>
        </button>
    </div>
}