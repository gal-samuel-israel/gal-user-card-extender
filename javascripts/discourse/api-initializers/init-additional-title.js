import { apiInitializer } from "discourse/lib/api";
import userCardAdditionalTitle from "../components/user-card-post-names/additional-title";
import userCardAdditionalTitleLegacy from "../components/user-card-post-names/additional-title-legacy";
import userPostAdditionalTitle from "../components/user-post-names/additional-title";
import userPostAdditionalTitleLegacy from "../components/user-post-names/additional-title-legacy";

export default apiInitializer("1.6", (api) => {
    const outlet1 = "user-card-post-names";
    const outlet2 = "user-post-names";
    const useGjs = settings?.use_gjs !== false;

    api.renderInOutlet(
      outlet1,
      useGjs ? userCardAdditionalTitle : userCardAdditionalTitleLegacy
    );
    api.renderInOutlet(
      outlet2,
      useGjs ? userPostAdditionalTitle : userPostAdditionalTitleLegacy
    );
});
