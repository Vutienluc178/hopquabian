/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef } from 'react';

interface MathTextProps {
  text: string | number;
  watch?: any;
}

declare global {
  interface Window {
    MathJax: any;
  }
}

export const MathText: React.FC<MathTextProps> = ({ text, watch }) => {
  const nodeRef = useRef<HTMLSpanElement>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const typeset = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    
    timeoutRef.current = setTimeout(() => {
      if (window.MathJax && window.MathJax.typesetPromise && nodeRef.current) {
        try {
          // Use typesetPromise directly on the node
          window.MathJax.typesetPromise([nodeRef.current]).catch((err: any) => {
            console.warn("MathJax typeset error:", err);
          });
        } catch (e) {
          console.warn("MathJax error:", e);
        }
      }
    }, 100); 
  };

  useEffect(() => {
    typeset();
    
    // If MathJax isn't loaded yet, poll for it
    if (!window.MathJax || !window.MathJax.typesetPromise) {
      const checkInterval = setInterval(() => {
        if (window.MathJax && window.MathJax.typesetPromise) {
          typeset();
          clearInterval(checkInterval);
        }
      }, 500);
      return () => {
        clearInterval(checkInterval);
        if (timeoutRef.current) clearTimeout(timeoutRef.current);
      };
    }

    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [text, watch]);

  // Re-render MathJax when container size changes, window resizes, or parent attributes change
  useEffect(() => {
    if (!nodeRef.current) return;
    
    const observer = new ResizeObserver(() => {
      typeset();
    });
    observer.observe(nodeRef.current);
    
    const mutationObserver = new MutationObserver((mutations) => {
      const hasStyleOrClassChange = mutations.some(m => m.type === 'attributes' && (m.attributeName === 'class' || m.attributeName === 'style'));
      if (hasStyleOrClassChange) {
        typeset();
      }
    });
    
    if (nodeRef.current.parentElement) {
      mutationObserver.observe(nodeRef.current.parentElement, { attributes: true });
    }
    
    window.addEventListener('resize', typeset);
    
    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
      window.removeEventListener('resize', typeset);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const safeText = text != null ? String(text) : '';
  
  // Smart processing: only replace \\ and \n with <br/> OUTSIDE of math delimiters ($ or $$)
  // This prevents breaking LaTeX environments like \begin{cases} ... \\ ... \end{cases}
  const processedHtml = React.useMemo(() => {
    if (!safeText) return '';
    
    // Split by math delimiters (keeping the delimiters in the result)
    const parts = safeText.split(/(\$\$.*?\$\$|\$.*?\$)/gs);
    
    return parts.map((part, index) => {
      // Even indices are non-math parts
      if (index % 2 === 0) {
        // Handle \ or \\ or \n as line breaks outside of math blocks
        return part.replace(/\\{1,2}/g, '<br/>').replace(/\n/g, '<br/>');
      }
      // Odd indices are math parts - return as is
      return part;
    }).join('');
  }, [safeText]);
  
  return (
    <span 
      ref={nodeRef} 
      dangerouslySetInnerHTML={{ __html: processedHtml }} 
    />
  );
};
