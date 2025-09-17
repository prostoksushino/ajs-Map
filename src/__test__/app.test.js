
import ErrorRepository from '../js/app.js';


describe('ErrorRepository', () => {
  let repo;

  beforeEach(() => {
    repo = new ErrorRepository();
  });

  test('перевод известного кода ошибки', () => {
    expect(repo.translate(200)).toBe('OK');
    expect(repo.translate(404)).toBe('Not Found');
    expect(repo.translate(500)).toBe('Internal Server Error');
  });

  test('возврат Unknown error для неизвестного кода', () => {
    expect(repo.translate(999)).toBe('Unknown error');
    expect(repo.translate(123)).toBe('Unknown error');
  });
});