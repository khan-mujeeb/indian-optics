import Map "mo:core/Map";
import Iter "mo:core/Iter";
import Array "mo:core/Array";
import Text "mo:core/Text";
import Nat "mo:core/Nat";
import Int "mo:core/Int";
import Types "../types/records";

module {
  public type SpectacleRecord = Types.SpectacleRecord;
  public type RecordInput = Types.RecordInput;
  public type ContactSubmission = Types.ContactSubmission;
  public type ContactInput = Types.ContactInput;
  public type RecordId = Types.RecordId;

  /// Generate a pseudo-UUID-style ID from timestamp and counter
  public func generateId(counter : Nat) : RecordId {
    "rec-" # counter.toText()
  };

  /// Create a new SpectacleRecord from input, assigning id and createdAt
  public func newRecord(input : RecordInput, id : RecordId, now : Int) : SpectacleRecord {
    {
      id;
      name = input.name;
      phone = input.phone;
      date = input.date;
      leftEye = input.leftEye;
      rightEye = input.rightEye;
      spectacleType = input.spectacleType;
      price = input.price;
      comment = input.comment;
      createdAt = now;
    }
  };

  /// Create a new ContactSubmission from input, assigning id and createdAt
  public func newContact(input : ContactInput, id : RecordId, now : Int) : ContactSubmission {
    {
      id;
      name = input.name;
      phone = input.phone;
      message = input.message;
      createdAt = now;
    }
  };

  /// Return all records sorted by createdAt descending (latest first)
  public func sortedDescending(records : Map.Map<RecordId, SpectacleRecord>) : [SpectacleRecord] {
    let all = records.values().toArray();
    all.sort<SpectacleRecord>(
      func(a, b) { Int.compare(b.createdAt, a.createdAt) }
    )
  };

  /// Filter records by name (partial, case-insensitive) or phone substring
  public func search(records : Map.Map<RecordId, SpectacleRecord>, term : Text) : [SpectacleRecord] {
    let lower = term.toLower();
    let matched = records.values().filter(
      func(r : SpectacleRecord) : Bool {
        r.name.toLower().contains(#text lower) or
        r.phone.contains(#text lower)
      }
    ).toArray();
    matched.sort<SpectacleRecord>(
      func(a, b) { Int.compare(b.createdAt, a.createdAt) }
    )
  };
};
