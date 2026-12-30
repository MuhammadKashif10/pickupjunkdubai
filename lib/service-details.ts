/**
 * Long-form content for each service page. Written for that service only.
 * Rules: business facts come from `confirmed` and the item lists in lib/content.ts. Anything the
 * owner hasn't confirmed (gas cylinders, soil, tyres, dismantling, prices, timings) is phrased as
 * "ask us first" and never as a promise.
 */
export type ServiceDetail = {
  /** Service overview: heading and paragraphs. */
  about: { title: string; text: string[] };
  /** Why use us for this job: confirmed facts, applied to the service. */
  benefits: { title: string; items: [string, string][] };
  /** Limits and items to check before booking. */
  limits: { title: string; items: string[] };
  steps: { title: string; items: [string, string][] };
  /** Who uses the service: homes and businesses. */
  cases: { title: string; items: [string, string][] };
  faq: { q: string; a: string }[];
  /** Other services worth showing beside this one. */
  others: string[];
  cta: string;
};

export const serviceDetails: Record<string, ServiceDetail> = {
  'furniture-removal': {
    about: {
      title: 'Bulky furniture, taken from where it stands',
      text: [
        'Furniture is the hardest thing to get rid of in a Dubai home. It doesn’t fit in a bin, it rarely fits in a car, and in an apartment it has to pass through a hallway, a lift and a lobby before it’s even outside. Our furniture removal service starts in the room: we pick up the sofa, bed or wardrobe there and carry it all the way out.',
        'Use it for one piece or for a full set. It suits furniture that’s broken, stained or simply too big for where you live now. If a piece is still in good shape, sell it or give it away first, then have us collect whatever is left.',
      ],
    },
    benefits: {
      title: 'Why have old furniture collected?',
      items: [
        ['No lifting for you', 'We carry items from any room and any floor, so you don’t need to drag a sofa to the lobby.'],
        ['Mixed loads are fine', 'A mattress, a desk and four dining chairs can go in the same collection.'],
        ['Nothing left by the bins', 'Leaving furniture beside a skip is banned in Dubai. Ours goes to authorised facilities.'],
      ],
    },
    limits: {
      title: 'Check with us first',
      items: [
        'Pieces built into a wall or assembled inside the room: tell us the size and how they’re fixed',
        'Furniture with bed bugs or mould: mention it before we come',
        'Landlord’s or developer’s furniture: get written agreement that it can go',
      ],
    },
    steps: {
      title: 'How furniture removal works',
      items: [
        ['List the pieces', 'Name each item with a rough size: “three-seat sofa, king bed, two-door wardrobe”.'],
        ['Check the way out', 'Measure the door, the lift and any tight corner. Tell us if something came in through a balcony or in parts.'],
        ['Agree the collection', 'We go through the list, your floor and the lift arrangements with you.'],
        ['We carry it out', 'Empty drawers and strip beds beforehand. We take the furniture from the room to the vehicle.'],
      ],
    },
    cases: {
      title: 'Homes, rentals and workplaces',
      items: [
        ['Replacing a sofa or bed', 'Have the old one collected before the delivery, so the new one can go straight into place.'],
        ['Furnished rentals and holiday homes', 'Owners and managers can clear worn sofas, headboards and mattresses between guests or tenants.'],
        ['Staff housing and offices', 'Beds, lockers, desks and chairs in quantity. Send a count for each type.'],
      ],
    },
    faq: [
      { q: 'Do you collect just one piece of furniture?', a: 'Yes. Tell us what it is, its size and which floor it’s on, and we’ll go through the collection with you.' },
      { q: 'What furniture do you take?', a: 'Sofas, armchairs, beds, mattresses, wardrobes, dining tables, chairs, desks, shelving, bookcases and outdoor furniture. If yours isn’t listed, ask us.' },
      { q: 'Do I need to bring furniture downstairs?', a: 'No. We collect from inside your home or office, from any room and any floor.' },
      { q: 'What if a wardrobe won’t fit in the lift?', a: 'Tell us its measurements and how it was brought in. We’ll discuss the options with you before the day.' },
      { q: 'What happens to old furniture after collection?', a: 'We take everything we collect to authorised waste disposal or recycling facilities.' },
    ],
    others: ['moving-clear-outs', 'appliance-removal', 'household-junk'],
    cta: 'Which piece of furniture needs to go?',
  },
  'appliance-removal': {
    about: {
      title: 'Heavy, plugged in and in the way',
      text: [
        'An old fridge or washing machine is awkward in a different way from furniture. It’s dense, it may still hold water, and it’s usually wedged between kitchen units. We collect household appliances and electronics from the kitchen, laundry or living room and take them to authorised disposal or recycling facilities.',
        'Electrical items shouldn’t go in household bins. They can contain hazardous substances, and Dubai Municipality has separate guidelines for recycling them. Collecting an appliance keeps it out of general rubbish and saves you wrestling it into a car.',
      ],
    },
    benefits: {
      title: 'Why book an appliance collection?',
      items: [
        ['From kitchen to vehicle', 'We take the machine from where it stands, on any floor.'],
        ['Electronics as well', 'TVs, computers, monitors and printers can join the fridge and the microwave.'],
        ['Working or not', 'It doesn’t matter if it’s broken. If it still works, think about selling or donating it first.'],
      ],
    },
    limits: {
      title: 'Before we can take it',
      items: [
        'Gas and hard-wired appliances must be disconnected by a qualified technician',
        'Fridges and freezers should be emptied and defrosted',
        'Washing machines and dishwashers should be drained',
        'Gas cylinders and air-conditioning units: ask us before booking',
      ],
    },
    steps: {
      title: 'How appliance removal works',
      items: [
        ['Tell us the machine', 'Type, rough size and whether it’s freestanding or built in.'],
        ['Disconnect it safely', 'Power off, water drained, and gas closed off by a technician.'],
        ['Time it with a delivery', 'If a new one is coming, share the date so there’s room to install it.'],
        ['We take it out', 'Clear the floor between the kitchen and the front door, and we do the rest.'],
      ],
    },
    cases: {
      title: 'Kitchens, laundries and pantries',
      items: [
        ['Upgrading at home', 'Take out the old fridge, washer or cooker when the replacement arrives.'],
        ['Landlords', 'Remove broken white goods before a flat is let again.'],
        ['Offices and shared housing', 'Pantry fridges, microwaves, water dispensers and several washing machines at once.'],
      ],
    },
    faq: [
      { q: 'Do you collect appliances that no longer work?', a: 'Yes. We collect fridges, freezers, washing machines, dryers, cookers, dishwashers and small kitchen appliances, working or broken.' },
      { q: 'Can you disconnect my gas cooker?', a: 'Have a qualified technician disconnect gas and hard-wired appliances first. Then we can collect them.' },
      { q: 'Do you collect TVs and other electronics?', a: 'Yes. We collect electronics from homes and offices, including TVs, computers, monitors and printers.' },
      { q: 'Should I defrost the freezer?', a: 'Yes. Empty it, switch it off and leave the door open well before the collection, so it’s dry and lighter to move.' },
      { q: 'Where do old appliances go?', a: 'To authorised waste disposal or recycling facilities, like everything we collect.' },
    ],
    others: ['furniture-removal', 'renovation-waste-removal', 'office-clear-outs'],
    cta: 'Old appliance taking up space?',
  },
  'household-junk': {
    about: {
      title: 'For the things that don’t belong to any category',
      text: [
        'Most homes don’t have one big thing to throw away. They have forty small ones: a box of cables, a cracked suitcase, toys from three birthdays ago, a lamp with no shade. Our household junk removal is for that mixture. You don’t need to sort it by type or work out which bin each piece belongs in.',
        'It’s the right choice for storerooms, garages, spare rooms and the cupboard you avoid opening. If the job is mainly large furniture, appliances or a full move-out, the pages for those services will tell you more.',
      ],
    },
    benefits: {
      title: 'Why hand over the whole pile?',
      items: [
        ['One collection for mixed things', 'Boxes, toys, rugs and small furniture can all go together.'],
        ['Start from the storeroom', 'We collect from the room itself, so nothing has to be staged in the hallway.'],
        ['A finished job', 'Several trips to the bin room become one visit.'],
      ],
    },
    limits: {
      title: 'Set these aside',
      items: [
        'Paint, chemicals and loose batteries: we collect them, but separately, so tell us in advance',
        'Personal papers, bank cards and passports: check boxes before they go',
        'Food waste and ordinary rubbish: use your usual household bins',
        'Gas cylinders: ask us before booking',
      ],
    },
    steps: {
      title: 'How a household clear-out works',
      items: [
        ['Pick one space', 'A storeroom, garage or single cupboard is easier than the whole home at once.'],
        ['Make three piles', 'Keep, give away, collect. Put doubtful items in “keep” for now.'],
        ['Estimate the size', 'Describe it in boxes or by floor area, for example “about fifteen boxes and a rug”.'],
        ['We take the third pile', 'From the storeroom, garage or bedroom, leaving the space empty.'],
      ],
    },
    cases: {
      title: 'When people call us for clutter',
      items: [
        ['Storerooms and garages', 'Years of boxes, shelves, bikes and broken things in one go.'],
        ['A new use for a room', 'Turning a box room into a nursery, a study or a guest room.'],
        ['Before viewings', 'Clear surfaces and empty cupboards help a home show well when you sell or let it.'],
      ],
    },
    faq: [
      { q: 'What counts as household junk?', a: 'Everyday items you no longer want: boxes, toys, lamps, kitchenware, rugs, suitcases, small furniture and storeroom leftovers.' },
      { q: 'Do I need to bag or box everything?', a: 'It helps with small loose items, but larger things can be left as they are. Wrap anything sharp or broken.' },
      { q: 'Can you collect from a garage or roof store?', a: 'Yes. Tell us where the items are and how the space is reached.' },
      { q: 'Can furniture and clutter go together?', a: 'Yes. Mention the largest pieces so we know what to expect.' },
      { q: 'Can I add old paint tins or batteries?', a: 'We collect paint, chemicals and loose batteries, but handle and transport them separately from general junk. Tell us about them when you get in touch.' },
    ],
    others: ['furniture-removal', 'balcony-and-garden-junk', 'moving-clear-outs'],
    cta: 'Which room do you want back?',
  },
  'office-clear-outs': {
    about: {
      title: 'From ten desks to a whole floor',
      text: [
        'Clearing an office has more moving parts than clearing a home. There’s a lease to satisfy, a building that controls the goods lift, staff who still need to work, and computers with data on them. We collect the furniture and equipment, and arrange the timing with you so the rest can fit around it.',
        'That could mean one meeting room before a refit, a storeroom of broken chairs, or everything left once the business has moved. We collect from inside the office, on any floor.',
      ],
    },
    benefits: {
      title: 'Why businesses use a clearance service',
      items: [
        ['Furniture and IT together', 'Desks, cabinets, monitors and printers leave in the same collection.'],
        ['Staged if you need it', 'Clear one zone at a time while people keep working elsewhere.'],
        ['Proper disposal', 'Items go to authorised waste disposal or recycling facilities, not into the building’s bins.'],
      ],
    },
    limits: {
      title: 'Sort out before collection day',
      items: [
        'Data: wipe or remove hard drives. We don’t provide data destruction',
        'Documents: shred confidential papers and empty every drawer',
        'Fixed items: check your lease for what must stay or be reinstated',
        'Machinery, medical or industrial waste: ask us first, as it may need a specialist',
      ],
    },
    steps: {
      title: 'How an office clearance works',
      items: [
        ['Send an inventory', 'Count by type: desks, chairs, cabinets, screens. A floor plan is useful too.'],
        ['Get the building’s terms', 'Goods lift, permitted hours, loading bay and any pass for visitors.'],
        ['Agree a schedule', 'One visit or several, around your team and your handover date.'],
        ['We clear the space', 'Someone on site confirms what goes. We collect it from each room.'],
      ],
    },
    cases: {
      title: 'Offices, shops and stores',
      items: [
        ['Relocating or downsizing', 'Remove what isn’t going to the new office before the lease ends.'],
        ['Shops and showrooms', 'Counters, display shelving and stockroom furniture when a unit closes or is refitted.'],
        ['Clinics, salons and studios', 'Reception desks, chairs and cabinets, once any medical or chemical items have been dealt with.'],
      ],
    },
    faq: [
      { q: 'What office items do you collect?', a: 'Desks, office chairs, filing cabinets, shelving, meeting tables, partitions, computers, monitors and printers.' },
      { q: 'Can you work outside office hours?', a: 'Tell us when your building allows removals and when your team is away, and we’ll arrange the timing with you.' },
      { q: 'Do you wipe data from old computers?', a: 'No. Wipe or remove data storage before the collection. If you need a certificate of destruction, use a specialist IT disposal company.' },
      { q: 'Can you clear part of an office while we keep working?', a: 'Yes. A clearance can be split by room or zone. Mark what’s going so nothing in use is taken.' },
      { q: 'Do you clear shops as well as offices?', a: 'Yes. We collect shelving, counters, furniture, cartons and electronics from commercial units.' },
    ],
    others: ['furniture-removal', 'appliance-removal', 'renovation-waste-removal'],
    cta: 'Office, shop or floor to clear?',
  },
  'moving-clear-outs': {
    about: {
      title: 'Movers take what you keep. We take the rest',
      text: [
        'Moving day has a habit of revealing how much you don’t want. The wardrobe that won’t fit the new bedroom, the balcony chairs, six boxes nobody has opened since the last move. Our moving-out clearance collects what’s staying behind, so the property is empty when you hand it back.',
        'It works alongside your movers, not instead of them. Some people clear first, to make packing easier. Others wait until the lorry has gone and have us collect whatever remains.',
      ],
    },
    benefits: {
      title: 'Why clear before handover?',
      items: [
        ['An empty property', 'Furniture, boxes and appliances are gone before the inspection.'],
        ['Less to move', 'You don’t pay to transport things you’ll throw away at the other end.'],
        ['Any room, any floor', 'We collect from bedrooms, balconies and storerooms, including in high-rise buildings.'],
      ],
    },
    limits: {
      title: 'Don’t let these go by mistake',
      items: [
        'Anything on the landlord’s inventory, including fitted appliances and curtains',
        'Keys, remotes, access cards and parking tags',
        'Passports, tenancy papers and valuables: keep these with you',
        'Items your movers will come back for: label them clearly',
      ],
    },
    steps: {
      title: 'How a moving-out clearance works',
      items: [
        ['Fix your dates', 'Tell us your moving date and the handover or inspection date.'],
        ['Mark what stays behind', 'Stickers or one designated room will keep junk and belongings apart.'],
        ['Book the lift twice', 'Your building may need a slot for the movers and another for the collection.'],
        ['Empty and ready', 'We collect the leftovers. You clean, take photos and return the keys.'],
      ],
    },
    cases: {
      title: 'Tenants, owners and agents',
      items: [
        ['End of a tenancy', 'Clear everything that isn’t on the inventory before the final inspection.'],
        ['Leaving the UAE', 'Sell what you can, then have the unsold items collected in the last week.'],
        ['Landlords and agents', 'Remove what a former tenant has given up, so cleaning and viewings can start.'],
      ],
    },
    faq: [
      { q: 'Should I book you before or after the movers?', a: 'Either works. Clearing first makes packing easier. Clearing afterwards catches anything you decide not to take on the day.' },
      { q: 'Can you clear a whole flat or villa?', a: 'Yes. Tell us the number of rooms, the largest pieces and whether there’s a balcony, garage or garden to include.' },
      { q: 'Will you take opened packing boxes?', a: 'Yes. Flatten them if you can. Boxes, bubble wrap and packing paper can go with the larger items.' },
      { q: 'I’ve already left Dubai. Can someone else let you in?', a: 'Yes, an agent, friend or building contact can give access. Send us their details and a clear list of what’s going.' },
      { q: 'Do I need to be packed before you arrive?', a: 'No, but separate your belongings from what’s being collected so there’s no confusion.' },
    ],
    others: ['furniture-removal', 'household-junk', 'appliance-removal'],
    cta: 'Handing back the keys soon?',
  },
  'renovation-waste-removal': {
    about: {
      title: 'What the builders leave behind',
      text: [
        'A new bathroom can produce a surprising weight of old tiles, plaster and porcelain, and none of it can go in a household bin. Contractors sometimes include removal in their price, and sometimes don’t. When they don’t, or when a pile appears after they’ve gone, we collect it.',
        'The service covers home renovations: kitchens, bathrooms, flooring, painting and small alterations. We take rubble, tiles, plaster, concrete pieces and broken fixtures as well as complete old kitchens and bathrooms.',
      ],
    },
    benefits: {
      title: 'Why have debris collected?',
      items: [
        ['Heavy waste, carried for you', 'Tiles and rubble weigh far more than they look. We bring them out from any floor.'],
        ['Fixtures and debris together', 'The old bath, the units and the broken tiles can leave at the same time.'],
        ['Taken to the right place', 'Dumping debris is banned in Dubai. We use authorised disposal or recycling facilities.'],
      ],
    },
    limits: {
      title: 'Handled separately, or ask first',
      items: [
        'Suspected asbestos: don’t disturb it. An approved specialist must remove it, and we collect it separately from other waste',
        'Leftover paint, solvents and adhesives: collected separately, so tell us in advance',
        'Soil and garden earth: ask us before booking',
        'Glass panels and mirrors: mention them so they can be planned for',
      ],
    },
    steps: {
      title: 'How renovation waste removal works',
      items: [
        ['Read your contract', 'See whether your contractor removes debris, and which types.'],
        ['Keep the pile tidy', 'Use strong bags, don’t overfill them, and keep corridors and exits clear.'],
        ['Tell us weight, not just size', 'Say how many bags or square metres of tile, and which floor they’re on.'],
        ['We clear it', 'From the room or balcony through to the vehicle, so finishing work can begin.'],
      ],
    },
    cases: {
      title: 'From one bathroom to a full refit',
      items: [
        ['Kitchen and bathroom replacements', 'Old units, worktops, baths, basins and toilets along with the tiles.'],
        ['Flooring and decorating', 'Lifted tiles, plaster and leftover materials after the work is done.'],
        ['Shops and offices between tenants', 'Partitions, fixtures and debris when a unit is being changed.'],
      ],
    },
    faq: [
      { q: 'Do you collect rubble from apartments?', a: 'Yes. We collect from any room and any floor, using the building’s service lift. Ask your management how debris may be moved.' },
      { q: 'What renovation waste do you take?', a: 'Rubble, tiles, plaster, concrete pieces, broken fixtures, and old kitchens and bathrooms.' },
      { q: 'Does my contractor have to remove the debris?', a: 'It depends on your agreement. Check the quote, and ask where the waste will be taken.' },
      { q: 'Should rubble be in bags?', a: 'Strong bags that aren’t overfilled make it easier and safer to carry. Tell us if it’s loose.' },
      { q: 'Can you take a bathroom before the tiler starts?', a: 'Yes. Have a plumber disconnect everything first, then tell us when the old suite will be out.' },
    ],
    others: ['appliance-removal', 'household-junk', 'garden-waste-removal'],
    cta: 'Debris waiting to be cleared?',
  },
  'balcony-and-garden-junk': {
    about: {
      title: 'Outdoor things don’t last long in this climate',
      text: [
        'Dubai’s sun splits plastic, fades fabric and dries out timber, and sea air rusts anything metal. Chairs that looked fine in October can be unsafe by June. We collect outdoor furniture and the assorted objects that live on balconies, terraces and in gardens.',
        'This page is about items: chairs, pots, parasols, barbecues. For plant material such as branches, fronds and grass, see garden waste removal. The two can be collected together if you have both.',
      ],
    },
    benefits: {
      title: 'Why clear the balcony or garden?',
      items: [
        ['Space you already own', 'A clear balcony is an extra place to sit for half the year.'],
        ['Out through the flat, by us', 'We carry bulky outdoor pieces from the balcony, on any floor.'],
        ['Safer in the wind', 'Broken parasols and loose items on a high balcony are a hazard. Clear them before the weather turns.'],
      ],
    },
    limits: {
      title: 'Prepare or ask about these',
      items: [
        'Planters: empty the soil first, or ask us about it',
        'Gas barbecues: disconnect the cylinder, and ask us before including it',
        'Hot tubs, large sheds and fixed pergolas: ask us, with sizes',
        'Artificial grass and paving: ask us before booking',
      ],
    },
    steps: {
      title: 'How an outdoor clear-out works',
      items: [
        ['Look at everything outside', 'Balcony, terrace, side yard, roof. Test chairs and tables before you keep them.'],
        ['Empty and brush down', 'Tip out rainwater and soil, and shake off sand, so nothing trails through the home.'],
        ['Tell us the route', 'Through the living room and lift, or around by a side gate.'],
        ['We bring it out', 'Protect any light-coloured flooring if you’re concerned, and we’ll carry the items through.'],
      ],
    },
    cases: {
      title: 'Balconies, terraces, gardens',
      items: [
        ['Apartment balconies', 'Rusted sets, dead planters, drying racks and boxes stored outside.'],
        ['Villa gardens and roofs', 'Swings, trampolines, loungers, parasols and old barbecues.'],
        ['Cafés and shared terraces', 'Worn outdoor tables, chairs and umbrellas being replaced.'],
      ],
    },
    faq: [
      { q: 'What outdoor items do you collect?', a: 'Chairs, tables, plant pots, parasols, old barbecues, garden tools and balcony storage.' },
      { q: 'Can you collect from a high-rise balcony?', a: 'Yes. We bring items through your apartment and down in the building’s service lift.' },
      { q: 'Do you take plants and soil?', a: 'Dead plants can go with green waste. Ask us about soil before booking, and keep it separate from everything else.' },
      { q: 'Can branches go with garden furniture?', a: 'Yes. Tell us about both and keep them in separate piles.' },
      { q: 'Will you take a barbecue with a gas bottle?', a: 'We collect old barbecues. Disconnect the gas cylinder first and ask us about it separately.' },
    ],
    others: ['garden-waste-removal', 'furniture-removal', 'household-junk'],
    cta: 'Ready to use your balcony again?',
  },
  'garden-waste-removal': {
    about: {
      title: 'Green waste, once the trimming is done',
      text: [
        'One afternoon with a hedge trimmer can leave more cuttings than a week’s worth of bins will hold. Palm fronds are worse: long, stiff, and lined with spines near the base. We collect garden green waste from villas and homes after you or your gardener have finished cutting.',
        'We take cuttings, branches, palm fronds and grass. Burning garden waste or leaving it on the roadside is banned in Dubai, so a pile behind the villa needs somewhere proper to go.',
      ],
    },
    benefits: {
      title: 'Why not leave it to the bins?',
      items: [
        ['Bulky by nature', 'Branches and fronds fill or block household bins after a few armfuls.'],
        ['Collected where it lies', 'Front garden, back garden or side passage: tell us and we’ll take it from there.'],
        ['One trip with other junk', 'Broken loungers and pots can go on the same visit as the cuttings.'],
      ],
    },
    limits: {
      title: 'Keep out of the pile',
      items: [
        'Soil, sand, stones and gravel: ask us before booking',
        'Plastic pots, wire, string and irrigation pipe: these are junk, not green waste',
        'Pesticides and garden chemicals: collected separately, sealed and labelled',
        'Tree felling and trimming: ask us, or arrange a gardener first',
      ],
    },
    steps: {
      title: 'How garden waste collection works',
      items: [
        ['Finish cutting first', 'Let the gardener complete the job, so everything goes at once.'],
        ['Stack it in one place', 'Lay branches the same way round. Bag loose leaves and grass.'],
        ['Describe the pile', 'Length, height, and whether it’s mostly fronds, branches or grass.'],
        ['We load and remove it', 'From the drive, side gate or garden, to an authorised facility.'],
      ],
    },
    cases: {
      title: 'Villas, compounds and gardeners',
      items: [
        ['After a seasonal cut-back', 'Hedges, bougainvillea and shade trees trimmed before or after summer.'],
        ['Palm maintenance', 'Fronds and fruit stalks, stacked with the spiny ends facing the same way.'],
        ['Overgrown gardens', 'Clearing a neglected plot before you move in, let or sell.'],
      ],
    },
    faq: [
      { q: 'What garden waste do you collect?', a: 'Garden green waste, including cuttings, branches, palm fronds and grass.' },
      { q: 'Do garden cuttings need to be bagged?', a: 'Loose leaves and grass are easier in bags. Branches and fronds can be stacked.' },
      { q: 'Can you collect after my gardener has been?', a: 'Yes. Tell us which day they’re coming and roughly how much there’ll be.' },
      { q: 'Is it legal to burn garden waste in Dubai?', a: 'No. Dubai’s waste law bans disposing of waste by open burning, and leaving it anywhere that isn’t meant for it.' },
      { q: 'Where does green waste go after collection?', a: 'We take it to authorised waste disposal or recycling facilities.' },
    ],
    others: ['balcony-and-garden-junk', 'renovation-waste-removal', 'household-junk'],
    cta: 'Pile of cuttings behind the villa?',
  },
};
