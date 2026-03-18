-- Seed data: popular snorkel/beach spots around the world
-- Run after schema.sql

insert into spots (name, description, lat, lng, region, country, types, difficulty) values

-- Australia
('Great Barrier Reef - Cairns', 'World-famous reef with incredible marine biodiversity. Great for beginners with guided tours.', -16.9186, 145.7781, 'Queensland', 'Australia', '{snorkel,dive}', 'beginner'),
('Ningaloo Reef', 'Swim with whale sharks and manta rays at this UNESCO World Heritage site.', -22.6861, 113.6514, 'Western Australia', 'Australia', '{snorkel,dive}', 'intermediate'),
('Shelly Beach', 'Protected marine park with abundant sea life just minutes from Sydney.', -33.8020, 151.2892, 'New South Wales', 'Australia', '{snorkel,beach}', 'beginner'),
('Julian Rocks, Byron Bay', 'Subtropical to tropical fish and turtles at this rocky outcrop.', -28.6230, 153.6450, 'New South Wales', 'Australia', '{snorkel,dive}', 'intermediate'),
('Rottnest Island', 'Clear waters, coral reefs, and a chance to see quokkas on land.', -32.0067, 115.5278, 'Western Australia', 'Australia', '{snorkel,beach}', 'beginner'),

-- Southeast Asia
('Similan Islands', 'One of Asia''s top dive destinations with granite boulders and clear blue water.', 8.6500, 97.6333, 'Phang Nga', 'Thailand', '{snorkel,dive}', 'intermediate'),
('Koh Tao', 'Affordable dive training and easy snorkelling right off the beach.', 10.1000, 99.8333, 'Surat Thani', 'Thailand', '{snorkel,dive}', 'beginner'),
('Maya Bay, Phi Phi', 'Famous lagoon with colourful fish and crystal clear water.', 7.6785, 98.7592, 'Krabi', 'Thailand', '{snorkel,beach}', 'beginner'),
('Tulamben, Bali', 'Fascinating USAT Liberty shipwreck covered in coral, accessible from shore.', -8.2766, 115.5958, 'Bali', 'Indonesia', '{snorkel,dive}', 'intermediate'),
('Raja Ampat', 'Highest marine biodiversity on earth. Remote but unforgettable.', -0.5897, 130.5258, 'West Papua', 'Indonesia', '{snorkel,dive}', 'advanced'),
('Perhentian Islands', 'Pristine jungle-clad islands with turtles and reef sharks.', 5.9047, 102.7042, 'Terengganu', 'Malaysia', '{snorkel,beach,dive}', 'beginner'),

-- Caribbean & Central America
('Cozumel', 'Drift diving and snorkelling over dramatic wall reefs.', 20.4229, -86.9223, 'Quintana Roo', 'Mexico', '{snorkel,dive}', 'intermediate'),
('Belize Barrier Reef', 'Second largest barrier reef in the world. Excellent visibility.', 17.7000, -87.8000, 'Belize', 'Belize', '{snorkel,dive}', 'intermediate'),
('Bonaire', 'Diving capital of the Caribbean with easy shore access to pristine reefs.', 12.2019, -68.2624, 'Bonaire', 'Netherlands', '{snorkel,dive}', 'beginner'),
('Buck Island, USVI', 'Underwater trail with marked signage, perfect for beginners.', 17.7839, -64.6241, 'Saint Croix', 'US Virgin Islands', '{snorkel,beach}', 'beginner'),

-- Indian Ocean
('Ari Atoll, Maldives', 'Swim with whale sharks and manta rays in turquoise lagoons.', 3.8667, 72.8333, 'South Ari Atoll', 'Maldives', '{snorkel,dive}', 'intermediate'),
('Mahe Island', 'Granite formations and vibrant reef fish in protected marine parks.', -4.6796, 55.4920, 'Mahe', 'Seychelles', '{snorkel,beach}', 'beginner'),
('Watamu Marine Park', 'One of Kenya''s most biodiverse reefs with sea turtles year-round.', -3.3569, 40.0169, 'Kilifi', 'Kenya', '{snorkel,dive}', 'beginner'),

-- Red Sea & Mediterranean
('Ras Mohammed', 'Stunning drop-offs and endemic species at the tip of the Sinai.', 27.7369, 34.2492, 'South Sinai', 'Egypt', '{snorkel,dive}', 'intermediate'),
('Blue Hole, Dahab', 'World-famous dive site and excellent snorkelling in the shallows.', 28.5711, 34.5408, 'South Sinai', 'Egypt', '{snorkel,dive}', 'intermediate'),
('Pakleni Islands', 'Clear Adriatic waters with posidonia meadows and colourful fish.', 43.1628, 16.4083, 'Split-Dalmatia', 'Croatia', '{snorkel,beach}', 'beginner'),
('Cabo de Gata', 'Protected volcanic coastline with diverse Mediterranean marine life.', 36.7333, -2.0333, 'Almería', 'Spain', '{snorkel,beach}', 'beginner'),

-- Pacific & Hawaii
('Hanauma Bay, Oahu', 'Protected conservation area with calm, fish-filled waters. Perfect for beginners.', 21.2692, -157.6942, 'Oahu', 'USA', '{snorkel,beach}', 'beginner'),
('Molokini Crater, Maui', 'Partially submerged volcanic crater with 45m visibility.', 20.6328, -156.4966, 'Maui', 'USA', '{snorkel,dive}', 'intermediate'),
('Poor Knights Islands', 'Rated one of the top 10 dive sites in the world by Jacques Cousteau.', -35.4667, 174.7333, 'Northland', 'New Zealand', '{snorkel,dive}', 'intermediate'),
('Palau', 'Jellyfish Lake and world-class reef diversity in Micronesia.', 7.5150, 134.5825, 'Koror', 'Palau', '{snorkel,dive}', 'advanced');
