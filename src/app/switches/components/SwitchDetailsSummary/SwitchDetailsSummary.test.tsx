import SwitchDetailsSummary from "./SwitchDetailsSummary";

import { switchFactory } from "@/testing/factories/switches";
import { switchResolvers } from "@/testing/resolvers/switches";
import {
  renderWithProviders,
  screen,
  setupMockServer,
  within,
} from "@/testing/utils";

const switchDetails = switchFactory.build({
  management_mac: "00:11:22:33:44:55",
  target_image: "switch-os-1.0",
});

setupMockServer(switchResolvers.getSwitch.handler([switchDetails]));

describe("SwitchDetailsSummary", () => {
  it("displays the fetched image and management MAC in their named groups", async () => {
    renderWithProviders(<SwitchDetailsSummary id={switchDetails.id} />);

    expect(
      await within(screen.getByRole("group", { name: "Image" })).findByText(
        "switch-os-1.0"
      )
    ).toBeInTheDocument();
    expect(
      await within(screen.getByRole("group", { name: "Mac Address" })).findByText(
        "00:11:22:33:44:55"
      )
    ).toBeInTheDocument();
  });
});
