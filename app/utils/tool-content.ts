export type ToolContentPath =
  | '/'
  | '/tools/flour-strength'
  | '/tools/tin-mass'
  | '/tools/water-temperature'

export interface ToolFaq {
  readonly question: string
  readonly answer: string
}

export interface ToolContent {
  readonly heading: string
  readonly paragraphs: readonly string[]
  readonly faqs: readonly ToolFaq[]
}

export const toolContent: Record<ToolContentPath, ToolContent> = {
  '/': {
    heading: 'How the recipe calculator works',
    paragraphs: [
      'The recipe calculator starts from what you want to bake: the number and weight of dough balls, optional second ball size, wastage, and any old dough going in or out. Those values set the target dough mass, which is then split into the main dough and any preferments you add.',
      'Ingredient amounts are based on baker’s percentages measured against total flour. Hydration, salt, optional fat and yeast set how the target dough mass divides into flour, water, salt, fat and yeast. The yeast amount starts from room fermentation time and temperature, any controlled-temperature fermentation, and your chosen yeast type — fresh compressed, instant dry, active dry, stiff sourdough or liquid sourdough — with an optional adjustment percentage.',
      'If you use several flours, their shares divide the main dough flour; the individual amounts appear when the shares total exactly 100%. Autolysis, poolish and biga take their share of flour and water from the recipe, and poolish and biga also take yeast, so the main dough list shows what remains to mix.'
    ],
    faqs: [
      {
        question: 'What do the percentages mean in the recipe calculator?',
        answer: 'They are baker’s percentages relative to total flour. Hydration, salt, fat and yeast are each a percentage of the flour weight, rather than a share of the total dough.'
      },
      {
        question: 'How is the yeast amount chosen?',
        answer: 'The calculator bases yeast on room fermentation time and temperature, plus any controlled-temperature fermentation. Your yeast type and adjustment percentage then scale that amount.'
      },
      {
        question: 'Can I mix several flours or add a preferment?',
        answer: 'Yes. You can divide the flour across up to six flours, with individual amounts shown only when the shares total exactly 100%. You can also add autolysis, poolish or biga, each of which takes its flour and water share out of the main recipe.'
      }
    ]
  },
  '/tools/flour-strength': {
    heading: 'How flour strength blends are calculated',
    paragraphs: [
      'Flour strength is described by its W value. To hit a target W with two flours, the calculator places the target between their strengths and splits the blend on a straight line: the share of flour 2 is 100 × (target W − flour 1 W) ÷ (flour 2 W − flour 1 W), and flour 1 makes up the rest.',
      'To measure a mix you already have, it multiplies each flour’s percentage by its W value, adds the results and divides by 100. That gives the weighted strength of the blend; the shares must add up to exactly 100%.'
    ],
    faqs: [
      {
        question: 'Why does the blend calculator show no result?',
        answer: 'A two-flour blend needs a target W between the strengths of the two flours. If both flours are above the target, both are below it, or both have the same W, there is no blend that reaches the target.'
      },
      {
        question: 'How many flours can I work with?',
        answer: 'The target-W blender uses two flours. The existing-blend calculator accepts up to four flours, each with its own percentage and W value.'
      },
      {
        question: 'What W values can I enter?',
        answer: 'The inputs accept W values from 100 to 500 in steps of 10, and each share in the blend calculator runs from 0% to 100% in steps of 10%.'
      }
    ]
  },
  '/tools/tin-mass': {
    heading: 'How tin dough mass is estimated',
    paragraphs: [
      'The tin calculator estimates dough from the inside dimensions of your pan. For a rectangular tin, it multiplies the two side lengths to get the area. For a round tin, it uses the area of a circle from the diameter.',
      'The base dough mass is half the inside area in square centimetres — 0.5 g of dough per cm². The adjustment percentage then scales that result: −20% for a thinner base, +20% for a thicker one, in 5% steps.'
    ],
    faqs: [
      {
        question: 'Should I measure the tin inside or outside?',
        answer: 'Use the inside dimensions. The dough fills the inside of the pan, so outside measurements would overestimate the mass.'
      },
      {
        question: 'How does the adjustment percentage change the result?',
        answer: 'It scales the base dough mass up or down. Positive values add dough for a thicker base, negative values reduce it for a thinner one, and the control runs from −20% to +20% in 5% steps.'
      },
      {
        question: 'Does it work for both round and rectangular pans?',
        answer: 'Yes. Use the rectangular calculator with two inside side lengths for a sheet pan, or the round calculator with the inside diameter for a pizza tin. Both give a suggested dough mass in grams.'
      }
    ]
  },
  '/tools/water-temperature': {
    heading: 'How water temperature is calculated',
    paragraphs: [
      'The water temperature calculator balances your target final dough temperature against the room and the heat added by mixing. It works in Celsius or Fahrenheit and shows the result in the unit you choose.',
      'In plain terms, the formula is three times the desired dough temperature, minus twice the room temperature, plus 1, minus a mixer friction factor. The mixer factor is 1 for hands, 3 for a fork, 6 for plunging arms, and 9 for a spiral or planetary mixer. The result is never allowed below 4 °C.'
    ],
    faqs: [
      {
        question: 'What formula does the water temperature calculator use?',
        answer: 'It calculates 3 × desired dough temperature − 2 × room temperature + 1 − mixer factor, with a minimum result of 4 °C. Temperatures are converted to Celsius for the calculation and shown back in your chosen unit.'
      },
      {
        question: 'Which mixer should I select?',
        answer: 'Choose the option that matches how you mix: hands, fork, spiral, planetary or plunging arms. Each has its own friction factor, so a spiral or planetary mixer heats the dough more than mixing by hand.'
      },
      {
        question: 'Can I enter temperatures in Fahrenheit?',
        answer: 'Yes. Switch the temperature unit between Celsius and Fahrenheit, and the calculator converts the inputs and result while keeping half-degree steps.'
      }
    ]
  }
}
