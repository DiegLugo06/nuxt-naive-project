import { defineNuxtPlugin } from "#app";
import { h } from "vue";

export default defineNuxtPlugin(async (nuxtApp) => {
  if (import.meta.server) {
    // During SSR, create stubs that render a span with proper attributes
    // This prevents hydration mismatches by accepting all props/attrs
    const createNoopStub = (componentName: string) => ({
      name: `NaiveNoopStub-${componentName}`,
      inheritAttrs: false, // We'll handle attrs manually
      setup(props: any, { attrs, slots }: any) {
        return () => {
          // Create a span that accepts all attributes and events
          // Using display: contents makes it invisible but preserves structure
          const spanAttrs: any = {
            ...attrs,
            style: { 
              display: 'contents',
              ...(attrs.style || {})
            },
            // Forward all event listeners (they're already in attrs)
          };
          
          // Render a span that will be replaced on client
          // This prevents "extraneous attributes" warnings
          return h('span', spanAttrs, slots.default?.());
        };
      }
    });
    
    // Register all Naive UI components as stubs during SSR
    const naiveComponents = [
      'n-message-provider', 'n-button', 'n-card', 'n-input', 'n-select',
      'n-form', 'n-form-item', 'n-space', 'n-icon', 'n-alert', 'n-upload',
      'n-upload-dragger', 'n-progress', 'n-tag', 'n-switch', 'n-tooltip',
      'n-popover', 'n-modal', 'n-carousel', 'n-separator', 'n-spin',
      'n-card-section', 'n-input-number', 'n-button-group'
    ];
    
    naiveComponents.forEach(name => {
      nuxtApp.vueApp.component(name, createNoopStub(name));
    });
  } else {
    // On client side, load the real Naive UI
    const naive = await import('naive-ui');
    nuxtApp.vueApp.use(naive.default);
  }
});

