import Map "mo:core/Map";
import Types "./types/records";
import Common "./types/common";

module {
  // Old SpectacleRecord shape — before comment field was added
  type OldRecordId = Common.RecordId;
  type OldTimestamp = Common.Timestamp;
  type OldSpectacleRecord = {
    id : OldRecordId;
    name : Text;
    phone : Text;
    date : Text;
    leftEye : Text;
    rightEye : Text;
    spectacleType : Text;
    price : Float;
    createdAt : OldTimestamp;
  };

  type OldContactSubmission = Types.ContactSubmission; // unchanged

  type OldActor = {
    records : Map.Map<OldRecordId, OldSpectacleRecord>;
    contacts : Map.Map<OldRecordId, OldContactSubmission>;
  };

  type NewActor = {
    records : Map.Map<Types.RecordId, Types.SpectacleRecord>;
    contacts : Map.Map<Types.RecordId, Types.ContactSubmission>;
  };

  public func run(old : OldActor) : NewActor {
    let records = old.records.map<OldRecordId, OldSpectacleRecord, Types.SpectacleRecord>(
      func(_id, r) {
        { r with comment = null : ?Text }
      }
    );
    { records; contacts = old.contacts };
  };
};
