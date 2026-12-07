### Example

```Delphi
procedure OnMapEvent(var Value: Variant);
begin
  // Return the line number for this pass through the Map view.
  Value := %s.LineNo;
end;
```

### Usage

Use the line number for the current pass through this Map view. To return the view's running count of mapped records, use `%s.RecordCount` instead. A new pass through the view resets the line number. These counters belong to the Map view of type `%s`.

### Additional AI Info

For a value that restarts on each pass, read the view’s line number. When a nested Map produces an unexpected count, identify the view and pass before interpreting the number.
