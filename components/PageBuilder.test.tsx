import { render, screen } from "@testing-library/react";
import blocks from "@/data/data.json";
import { PageBuilder, type PageBlock } from "./PageBuilder";

describe("PageBuilder", () => {
  it("renders known block types from sample data", () => {
    render(<PageBuilder blocks={blocks as PageBlock[]} />);

    expect(screen.getByTestId("hero")).toBeTruthy();
    expect(screen.getByTestId("features")).toBeTruthy();
    expect(screen.getByTestId("pricing")).toBeTruthy();
    expect(screen.getByTestId("cta")).toBeTruthy();
  });

  it("does not crash on an unknown type like slider", () => {
    expect(() =>
      render(
        <PageBuilder blocks={[{ type: "slider", props: { title: "Carousel" } }]} />,
      ),
    ).not.toThrow();

    expect(screen.getByTestId("unknown-component")).toBeTruthy();
  });

  it("shows visible unknown-type messaging that includes the type string", () => {
    render(<PageBuilder blocks={blocks as PageBlock[]} />);

    expect(screen.getByTestId("unknown-component")).toBeTruthy();
    expect(
      screen.getByText(/Unknown component type:\s*slider/i),
    ).toBeTruthy();
  });

  it("still renders known blocks after an unknown block", () => {
    render(<PageBuilder blocks={blocks as PageBlock[]} />);

    expect(screen.getByTestId("unknown-component")).toBeTruthy();
    expect(screen.getByTestId("pricing")).toBeTruthy();
    expect(screen.getByTestId("cta")).toBeTruthy();
  });
});
