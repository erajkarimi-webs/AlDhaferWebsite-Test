import type { PageRoute } from '../data/companyData';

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

const VALID_ROUTES: ReadonlySet<PageRoute> = new Set<PageRoute>([
  'home',
  'about',
  'products',
  'tank-calibration',
  'civil-water',
  'advisory-trading',
  'digital-tools',
  'contact',
]);

function getModelContext(): ModelContextLike | undefined {
  if (typeof window === 'undefined') return undefined;
  const docCtx = (document as unknown as { modelContext?: ModelContextLike }).modelContext;
  if (docCtx?.registerTool) return docCtx;
  const navCtx = (navigator as unknown as { modelContext?: ModelContextLike }).modelContext;
  if (navCtx?.registerTool) return navCtx;
  return undefined;
}

export function registerCompanyWebMcpTools(
  onNavigate: (route: PageRoute, sectionId?: string) => void,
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
        'Navigates to an Al-Dhafer International page or opens the proposal quote modal.',
      inputSchema: {
        type: 'object',
        properties: {
          route: {
            type: 'string',
            enum: [
              'home',
              'about',
              'products',
              'tank-calibration',
              'civil-water',
              'advisory-trading',
              'digital-tools',
              'contact',
              'quote',
            ],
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
        const safeRoute: PageRoute = VALID_ROUTES.has(route as PageRoute)
          ? (route as PageRoute)
          : 'home';
        const sectionId =
          typeof input.sectionId === 'string' && input.sectionId.trim()
            ? input.sectionId.trim()
            : undefined;
        onNavigate(safeRoute, sectionId);
        return { status: 'navigated', route: safeRoute };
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
