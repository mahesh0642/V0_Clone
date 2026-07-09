import { Template, defaultBuildLogger } from "e2b";
import { template as nextJSTemplate } from "./template";
import dotenv from "dotenv";

dotenv.config();

(async () => {
  try {
    await Template.build(nextJSTemplate, "c0-build", {
      cpuCount: 4,
      memoryMB: 4096,
      onBuildLogs: defaultBuildLogger(),
      apiKey: "e2b_8423c0fc3c91406adad5148371329cb22479cd41",
    });
    console.log("Build completed successfully");
  } catch (err) {
    console.error("Build failed with error:", err);
    if (err && typeof err === "object" && "stack" in err) {
  
      console.error(err.stack);
    }
    process.exit(1);
  }
})();
