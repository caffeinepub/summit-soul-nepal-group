import Time "mo:core/Time";
import Text "mo:core/Text";
import Map "mo:core/Map";
import Order "mo:core/Order";
import Iter "mo:core/Iter";
import Array "mo:core/Array";
import Int "mo:core/Int";

actor {
  type ContactSubmission = {
    name : Text;
    email : Text;
    message : Text;
    timestamp : Time.Time;
  };

  module ContactSubmission {
    public func compare(sub1 : ContactSubmission, sub2 : ContactSubmission) : Order.Order {
      Int.compare(sub2.timestamp, sub1.timestamp);
    };
  };

  type InquirySubmission = {
    name : Text;
    company : Text;
    email : Text;
    messages : Text;
    inquiryType : Text;
    timestamp : Time.Time;
  };

  module InquirySubmission {
    public func compare(sub1 : InquirySubmission, sub2 : InquirySubmission) : Order.Order {
      Int.compare(sub2.timestamp, sub1.timestamp);
    };
  };

  let contactSubmissions = Map.empty<Text, ContactSubmission>();

  let inquirySubmissions = Map.empty<Text, InquirySubmission>();

  public shared ({ caller }) func submitContactForm(name : Text, email : Text, message : Text) : async () {
    let timestamp = Time.now();
    let id = timestamp.toText();

    let submission : ContactSubmission = {
      name;
      email;
      message;
      timestamp;
    };
    contactSubmissions.add(id, submission);
  };

  public shared ({ caller }) func submitInquiryForm(name : Text, company : Text, email : Text, messages : Text, inquiryType : Text) : async () {
    let timestamp = Time.now();
    let id = timestamp.toText();

    let submission : InquirySubmission = {
      name;
      company;
      email;
      messages;
      inquiryType;
      timestamp;
    };
    inquirySubmissions.add(id, submission);
  };

  public query ({ caller }) func getContactSubmissions() : async [ContactSubmission] {
    contactSubmissions.values().toArray().sort();
  };

  public query ({ caller }) func getInquirySubmissions() : async [InquirySubmission] {
    inquirySubmissions.values().toArray().sort();
  };
};
