import Map "mo:core/Map";
import RecordsMixin "mixins/records-api";
import Types "types/records";
import Migration "migration";

(with migration = Migration.run)
actor {
  // Stable state — persists across upgrades via enhanced orthogonal persistence
  let records = Map.empty<Types.RecordId, Types.SpectacleRecord>();
  let contacts = Map.empty<Types.RecordId, Types.ContactSubmission>();

  // Compose all domain mixins
  include RecordsMixin(records, contacts);
};
