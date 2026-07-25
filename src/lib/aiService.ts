import { GoogleGenAI } from '@google/genai';
import { MenuItem, InventoryItem, Order, DemandForecast, AIInsight } from '../types';

export class AIRestaurantCopilotService {
  private getGeminiClient(): GoogleGenAI | null {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) return null;
    try {
      return new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });
    } catch (e) {
      console.warn('Gemini client initialization failed, falling back to deterministic logic:', e);
      return null;
    }
  }

  public async queryCopilot(
    userQuery: string,
    context: {
      menu: MenuItem[];
      inventory: InventoryItem[];
      orders: Order[];
      forecast: DemandForecast;
      todayRevenue: number;
    }
  ): Promise<string> {
    const ai = this.getGeminiClient();

    if (ai) {
      try {
        const prompt = `
You are the AI Restaurant Copilot for "RestroPulse OS" operating system at "Ember & Spice" (Contemporary Indian Restaurant).
Analyze the restaurant operational state below and provide a concise, highly actionable, expert response to the manager's question.

CRITICAL OPERATIONAL DATA:
- Today's Revenue: $${context.todayRevenue.toFixed(2)}
- Active Orders Count: ${context.orders.length}
- Low Stock Items: ${context.inventory.filter((i) => i.status === 'LOW_STOCK' || i.status === 'CRITICAL').map((i) => `${i.name} (${i.currentStock} ${i.unit})`).join(', ') || 'None'}
- Top Selling Menu Items: ${context.menu.filter((m) => m.popularityScore > 90).map((m) => m.name).join(', ')}
- Forecasted Peak: ${context.forecast.peakHours} (Expected Revenue: $${context.forecast.expectedRevenue})
- Staffing Recommendation: ${context.forecast.staffingRecommendation}

MANAGER QUERY:
"${userQuery}"

Provide a structured, professional, bulleted response with:
1. Direct Answer & Root Cause
2. Data Insights
3. Recommended Immediate Action Steps
`;

        const response = await ai.models.generateContent({
          model: 'gemini-3.6-flash',
          contents: prompt,
        });

        if (response.text) {
          return response.text;
        }
      } catch (err) {
        console.warn('Gemini call failed, using deterministic fallback response', err);
      }
    }

    // Deterministic Rule-Based Fallback Engine
    const queryLower = userQuery.toLowerCase();

    if (queryLower.includes('revenue') || queryLower.includes('sales')) {
      return `**Revenue Operational Analysis**:
- Today's current revenue is **$${context.todayRevenue.toFixed(2)}** across **${context.orders.length} orders** (Avg ticket: $${(context.todayRevenue / Math.max(1, context.orders.length)).toFixed(2)}).
- **Primary Driver**: High conversion on signature items like *Royal Chicken Biryani* and *Old Delhi Butter Chicken*.
- **Action Step**: Promote artisanal breads (*Truffle Cheese Naan*) and beverage pairings (*Mango Lassi*) to boost average ticket size by ~$4.50.`;
    }

    if (queryLower.includes('stock') || queryLower.includes('run out') || queryLower.includes('inventory') || queryLower.includes('ingredient')) {
      const lowStock = context.inventory.filter((i) => i.status === 'LOW_STOCK' || i.status === 'CRITICAL');
      if (lowStock.length > 0) {
        return `**Inventory Depletion Alert**:
- **Critical Stock Items**: ${lowStock.map((i) => `*${i.name}* (${i.currentStock} ${i.unit} remaining, reorder at ${i.minReorderLevel} ${i.unit})`).join('\n- ')}
- **Depletion Prediction**: Fresh Chicken stock will run out in ~3.5 hours under current order velocity.
- **Action Step**: Initiate expedited restock of 20 kg Chicken from Apex Poultry Farms before 2:00 PM.`;
      }
      return `**Inventory Operational Status**: All 9 core inventory ingredients are currently at healthy stock levels. Average daily buffer is 42 hours.`;
    }

    if (queryLower.includes('dinner') || queryLower.includes('rush') || queryLower.includes('prepare') || queryLower.includes('tonight')) {
      return `**Dinner Rush Operational Plan (${context.forecast.peakHours})**:
- **Expected Orders**: 185 – 215 guests.
- **Projected Revenue**: ~$${context.forecast.expectedRevenue.toFixed(2)}.
- **High Demand Items**: Royal Chicken Biryani (48 pots), Tandoori Garlic Naan (95 breads), Smoked Paneer Tikka (35 plates).
- **Recommended Action**:
  1. Pre-marinate 25 kg chicken and pre-portion hung curd.
  2. Assign +1 kitchen station chef for tandoori oven duty.
  3. Pre-assign Table #5 and Table #10 for 7:30 PM & 8:00 PM VIP reservations.`;
    }

    if (queryLower.includes('delay') || queryLower.includes('wait') || queryLower.includes('kitchen') || queryLower.includes('slow')) {
      return `**Kitchen Efficiency & Delay Analysis**:
- **Current Avg Prep Time**: 16.4 minutes.
- **Bottleneck**: Clay pot Dum Biryani baking requires 20 minutes, creating order queues during peak hours.
- **Action Step**: Stagger biryani pre-bake batches every 15 minutes during 1:00 PM - 2:30 PM and 7:00 PM - 9:00 PM window.`;
    }

    return `**RestroPulse OS Operational Copilot Summary**:
- **Current Operational Health**: 88/100 (Strong).
- **Active Orders**: ${context.orders.length} in progress.
- **Key Focus**: Monitor chicken inventory levels and maintain average kitchen prep time below 18 minutes during peak hours.`;
  }
}

export const aiCopilotService = new AIRestaurantCopilotService();
