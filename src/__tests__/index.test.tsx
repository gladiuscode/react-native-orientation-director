import NativeOrientationDirector from '../NativeOrientationDirector';
import RNOrientationDirector from '../RNOrientationDirector';

jest.mock('../NativeOrientationDirector', () => ({
  __esModule: true,
  default: {
    getCurrentDisplay: jest.fn(),
    onDisplayChanged: jest.fn(),
  },
}));

const mockedNative = NativeOrientationDirector as unknown as {
  getCurrentDisplay: jest.Mock;
  onDisplayChanged: jest.Mock;
};

describe('RNOrientationDirector.getCurrentDisplay', () => {
  beforeEach(() => {
    mockedNative.getCurrentDisplay.mockReset();
  });

  it('resolves with the display size read from native', async () => {
    mockedNative.getCurrentDisplay.mockResolvedValue({
      width: 669,
      height: 951,
    });

    await expect(RNOrientationDirector.getCurrentDisplay()).resolves.toEqual({
      width: 669,
      height: 951,
    });
    expect(mockedNative.getCurrentDisplay).toHaveBeenCalledTimes(1);
  });
});
