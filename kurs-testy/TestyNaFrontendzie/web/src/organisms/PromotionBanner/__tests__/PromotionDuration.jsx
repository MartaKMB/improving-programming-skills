import React from "react";
import { screen, render } from "@testing-library/react";
import { PromotionDuration } from "../PromotionDuration";
import { getPromotionDuration } from "../../../utils/getPromotionDuration";

jest.mock("../../../utils/getPromotionDuration");
const mockGetPromotionDuration = getPromotionDuration;

describe("<PromotionDuration/>", () => {

  it("should display how long will take place promotion in days", () => {
    mockGetPromotionDuration.mockReturnValue({ type: "days", value: 2});

    render (<PromotionDuration promotion={{}} />);
    expect(screen.getByText("Promocja trwa jeszcze około 2 dni")).toBeInTheDocument();
  });

  it("should display how long will take place promotion in hours and minutes", () => {
    mockGetPromotionDuration.mockReturnValue({ type: "time", value: { hours: 2, minutes: 30, seconds: 15 },});

    render (<PromotionDuration promotion={{}} />);
    expect(screen.getByText("Promocja trwa jeszcze 2:30:15")).toBeInTheDocument();
  });
});
