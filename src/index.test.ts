import { main } from './index';

describe('main', () => {
  it('should run without errors', () => {
    const consoleSpy = jest.spyOn(console, 'log').mockImplementation();

    main();

    expect(consoleSpy).toHaveBeenCalledWith('Hello, World!');
    consoleSpy.mockRestore();
  });
});
