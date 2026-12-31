export interface WebMcpToolDefinition {
  name: string;
  description: string;
  inputSchema: Record<string, unknown>;
  execute: (input: Record<string, unknown>) => Promise<unknown> | unknown;
}

type ModelContextLike = {
  registerTool?: (tool: WebMcpToolDefinition) => unknown;
  unregisterTool?: (name: string) => unknown;
};

function getModelContext(): ModelContextLike | undefined {
  if (typeof window === 'undefined') return undefined;
  const docCtx = (document as unknown as { modelContext?: ModelContextLike }).modelContext;
  if (docCtx?.registerTool) return docCtx;
  const navCtx = (navigator as unknown as { modelContext?: ModelContextLike }).modelContext;
  if (navCtx?.registerTool) return navCtx;
  return undefined;
}

export function registerCompanyWebMcpTools(
  onNavigate: (route: 'home' | 'about' | 'products' | 'digital-tools' | 'contact' | 'terms' | 'privacy', sectionId?: string) => void,
  onOpenQuote: () => void,
): () => void {
  const ctx = getModelContext();
  if (!ctx?.registerTool) return () => {};

  const tools: WebMcpToolDefinition[] = [
    {
      name: 'get_company_overview',
      description:
        'Returns Al-Dhafer International corporate profile, headquarters, contact channels, and core engineering capabilities in Oman and the GCC.',
      inputSchema: {
        type: 'object',
        properties: {},
        additionalProperties: false,
      },
      execute: () => ({
        legalName: 'Al-Dhafer International for Investment & Development LLC',
        location: 'Al Hail North St., Seeb, Muscat, Sultanate of Oman (Postal Code 121)',
        email: 'info@aldhaferinternational.com',
        phone: '+968-91175743',
        services: [
          'EPC projects',
          'Water & wastewater engineering',
          'ATEX 3D laser tank calibration',
          'Automatic Tank Gauging (ATGs)',
          'Custom engineering software',
        ],
      }),
    },
    {
      name: 'navigate_site_section',
      description:
        'Navigates to an Al-Dhafer International page (home, about, products, digital-tools, contact, terms, privacy) or opens the proposal quote modal.',
      inputSchema: {
        type: 'object',
        properties: {
          route: {
            type: 'string',
            enum: ['home', 'about', 'products', 'digital-tools', 'contact', 'terms', 'privacy', 'quote'],
          },
          sectionId: { type: 'string' },
        },
        required: ['route'],
        additionalProperties: false,
      },
      execute: (input) => {
        const route = String(input.route || 'home');
        if (route === 'quote') {
          onOpenQuote();
          return { status: 'opened_quote_modal' };
        }
        const validRoute = route as
          | 'home'
          | 'about'
          | 'products'
          | 'digital-tools'
          | 'contact'
          | 'terms'
          | 'privacy';
        onNavigate(validRoute, typeof input.sectionId === 'string' ? input.sectionId : undefined);
        return { status: 'navigated', route: validRoute };
      },
    },
  ];

  const registeredNames: string[] = [];
  for (const tool of tools) {
    try {
      ctx.registerTool(tool);
      registeredNames.push(tool.name);
    } catch {
      // Ignore duplicate or unsupported registration errors in experimental runtimes
    }
  }

  return () => {
    if (!ctx.unregisterTool) return;
    for (const name of registeredNames) {
      try {
        ctx.unregisterTool(name);
      } catch {
        // Ignore cleanup errors
      }
    }
  };
}
