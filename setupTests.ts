export const useRouter = jest.spyOn(require("next/router"), "useRouter")
export const routerPush = jest.fn()

export class ResizeObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
}

beforeAll(() => {
  Object.defineProperty(navigator, "clipboard", {
    value: {
      writeText: jest.fn(),
    },
  })
})
