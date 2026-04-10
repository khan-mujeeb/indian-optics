import Common "common";

module {
  public type RecordId = Common.RecordId;
  public type Timestamp = Common.Timestamp;

  // Spectacle record as stored internally
  public type SpectacleRecord = {
    id : RecordId;
    name : Text;
    phone : Text;
    date : Text; // ISO date string e.g. "2024-01-15"
    leftEye : Text;
    rightEye : Text;
    spectacleType : Text; // Reading | Distance | Progressive | Sunglasses
    price : Float;
    comment : ?Text;
    createdAt : Timestamp;
  };

  // Input payload for creating/updating a record (no id or createdAt)
  public type RecordInput = {
    name : Text;
    phone : Text;
    date : Text;
    leftEye : Text;
    rightEye : Text;
    spectacleType : Text;
    price : Float;
    comment : ?Text;
  };

  // Contact form submission
  public type ContactSubmission = {
    id : RecordId;
    name : Text;
    phone : Text;
    message : Text;
    createdAt : Timestamp;
  };

  // Input payload for contact form
  public type ContactInput = {
    name : Text;
    phone : Text;
    message : Text;
  };
};
