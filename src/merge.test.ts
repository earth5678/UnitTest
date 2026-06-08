import { merge } from './merge';

describe('merge', () => {
  it('รวม 3 อาเรย์ที่มีค่าปกติให้เรียงจากน้อยไปมาก', () => {
    const collection_1 = [1, 5, 9];       // น้อย -> มาก
    const collection_2 = [8, 4, 2];       // มาก -> น้อย
    const collection_3 = [0, 3, 7];       // น้อย -> มาก

    const result = merge(collection_1, collection_2, collection_3);

    expect(result).toEqual([0, 1, 2, 3, 4, 5, 7, 8, 9]);
  });

  it('รองรับอาเรย์ว่างได้ (collection_2 ว่างเปล่า)', () => {
    const result = merge([1, 3], [], [2, 4]);

    expect(result).toEqual([1, 2, 3, 4]);
  });

  it('รองรับกรณีอาเรย์ว่างทั้งหมด', () => {
    const result = merge([], [], []);

    expect(result).toEqual([]);
  });

  it('รองรับค่าที่ซ้ำกันระหว่างอาเรย์', () => {
    const collection_1 = [1, 3, 3];
    const collection_2 = [5, 3, 1];
    const collection_3 = [2, 3, 4];

    const result = merge(collection_1, collection_2, collection_3);

    expect(result).toEqual([1, 1, 2, 3, 3, 3, 3, 4, 5]);
  });

  it('รองรับเลขติดลบ', () => {
    const collection_1 = [-5, 0, 10];
    const collection_2 = [3, -2, -8];
    const collection_3 = [-10, 1, 2];

    const result = merge(collection_1, collection_2, collection_3);

    expect(result).toEqual([-10, -8, -5, -2, 0, 1, 2, 3, 10]);
  });

  it('รองรับกรณีที่มีแค่อาเรย์เดียวที่มีข้อมูล', () => {
    const result = merge([], [], [2, 4, 9]);

    expect(result).toEqual([2, 4, 9]);
  });
});
