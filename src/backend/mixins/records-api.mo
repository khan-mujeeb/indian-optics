import Map "mo:core/Map";
import Time "mo:core/Time";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import RecordsLib "../lib/records";
import Types "../types/records";

mixin (
  records : Map.Map<Types.RecordId, Types.SpectacleRecord>,
  contacts : Map.Map<Types.RecordId, Types.ContactSubmission>
) {

  var idCounter : Nat = 0;

  // ── Record CRUD ──────────────────────────────────────────────────────────

  /// Add a new spectacle record. Requires authenticated caller.
  public shared ({ caller }) func addRecord(input : Types.RecordInput) : async Types.RecordId {
    if (caller.isAnonymous()) {
      Runtime.trap("Unauthorized: caller is anonymous");
    };
    idCounter += 1;
    let id = RecordsLib.generateId(idCounter);
    let record = RecordsLib.newRecord(input, id, Time.now());
    records.add(id, record);
    id
  };

  /// Get all records sorted by createdAt descending.
  public query func getRecords() : async [Types.SpectacleRecord] {
    RecordsLib.sortedDescending(records)
  };

  /// Get a single record by ID.
  public query func getRecord(id : Types.RecordId) : async ?Types.SpectacleRecord {
    records.get(id)
  };

  /// Update an existing record by ID. Requires authenticated caller.
  public shared ({ caller }) func updateRecord(id : Types.RecordId, input : Types.RecordInput) : async Bool {
    if (caller.isAnonymous()) {
      Runtime.trap("Unauthorized: caller is anonymous");
    };
    switch (records.get(id)) {
      case null { false };
      case (?existing) {
        let updated : Types.SpectacleRecord = {
          existing with
          name = input.name;
          phone = input.phone;
          date = input.date;
          leftEye = input.leftEye;
          rightEye = input.rightEye;
          spectacleType = input.spectacleType;
          price = input.price;
          comment = input.comment;
        };
        records.add(id, updated);
        true
      };
    }
  };

  /// Delete a record by ID. Requires authenticated caller.
  public shared ({ caller }) func deleteRecord(id : Types.RecordId) : async Bool {
    if (caller.isAnonymous()) {
      Runtime.trap("Unauthorized: caller is anonymous");
    };
    let exists = records.containsKey(id);
    if (exists) {
      records.remove(id);
    };
    exists
  };

  /// Search records by name (partial, case-insensitive) or phone substring.
  public query func searchRecords(term : Text) : async [Types.SpectacleRecord] {
    RecordsLib.search(records, term)
  };

  // ── Contact Form ─────────────────────────────────────────────────────────

  /// Submit a contact form entry. Public endpoint.
  public shared func submitContact(input : Types.ContactInput) : async Types.RecordId {
    idCounter += 1;
    let id = RecordsLib.generateId(idCounter);
    let submission = RecordsLib.newContact(input, id, Time.now());
    contacts.add(id, submission);
    id
  };
};
