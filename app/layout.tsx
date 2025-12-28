import '@/index.css'; // tailwind build output
import Script from 'next/script';
import type { ReactNode } from 'react';
import { Providers } from './providers';

// metadata intentionally omitted to avoid type mismatches in this workspace; add typed metadata if desired

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
        {/*
          Run a small script before React hydrates to remove attributes injected
          by browser extensions (e.g. Grammarly) that can cause hydration
          mismatches. This runs `beforeInteractive` so it executes before the
          client runtime hydrates React.
        */}
        <Script id="strip-extension-attrs" strategy="beforeInteractive">
          {`(function(){
            try{
              var attrs = ['data-new-gr-c-s-check-loaded','data-gr-ext-installed','data-grammarly-shadow-root','data-grammarly-inserted'];
              attrs.forEach(function(a){
                try{ document.documentElement.removeAttribute(a); }catch(e){}
                try{ document.body.removeAttribute(a); }catch(e){}
              });
              // Also remove attributes that start with common Grammarly prefix
              Array.from(document.documentElement.attributes || []).forEach(function(attr){
                if(/^data-grammarly/i.test(attr.name)) document.documentElement.removeAttribute(attr.name);
              });
              Array.from(document.body.attributes || []).forEach(function(attr){
                if(/^data-grammarly/i.test(attr.name)) document.body.removeAttribute(attr.name);
              });
            }catch(e){/* ignore */}
          })();`}
        </Script>

        <Providers>
          {children}
          {/* LeadConnectorHQ chat widget */}
          <Script
            id="leadconnector-chat"
            strategy="afterInteractive"
            dangerouslySetInnerHTML={{ __html: `
              (function(){
                var s=document.createElement('script');
                s.src='https://widgets.leadconnectorhq.com/loader.js';
                s.setAttribute('data-resources-url','https://widgets.leadconnectorhq.com/chat-widget/loader.js');
                s.setAttribute('data-widget-id','67ff121f119caa7e6578236b');
                s.async=true;
                document.head.appendChild(s);
              })();
            ` }}
          />
        </Providers>
      </body>
    </html>
  );
}
