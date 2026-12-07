### Example

```Delphi
procedure ScriptEvent(var Value: Variant);
begin
  // Use a field from your destination Definition. Return Null if the field or row is missing.
  Value := Null;
  if %s.Eof then Exit;
  if not %s.FieldExists('ExampleCode') then Exit;
  Value := %s['ExampleCode'].Value;
end;
```

### Usage

Read a field from the current record in the destination view of type `%s`. The cursor stays on the same record. Check the save result separately if the next step requires a stored record.

### Additional AI Info

Take the destination view and field code from the active destination Definition. A value read during mapping describes the current working record. Check the stored output separately when reporting a completed write.
