// Демофото з Unsplash. Замініть на власні перед публікацією.
export const img = (id: string, w: number) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`;
export const hero = '1503951914875-452162b0f3f1';
export const interior = '1585747860715-2ba37e788b70';
export const portraits = ['1500648767791-00dcc994a43e', '1506794778202-cad84cf45f1d', '1507003211169-0a1dd7228f2d'];
export const gallery = [interior, '1622286342621-4bd786c2447c', '1621605815971-fbc98d665033', '1605497788044-5a32c7078486', hero, '1599351431202-1e0f0137899a'];
// [група, хвилини, ціна] — порядок відповідає services.names у перекладах
export const services = [[0,45,600],[0,60,700],[0,30,400],[1,30,400],[1,60,700],[2,75,1000],[2,120,1600],[3,30,450],[3,40,550]] as const;
