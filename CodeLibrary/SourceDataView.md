### Example

```Delphi
procedure ScriptEvent(var Value: Variant);
begin
  // Use a field from your source Definition. Return Null if the field or row is missing.
  Value := Null;
  if %s.Eof then Exit;
  if not %s.FieldExists('ExampleCode') then Exit;
  Value := %s['ExampleCode'].Value;
end;
```

### Usage

Read a field from the current record in the source view of type `%s`. The cursor stays on the same record.

### Additional AI Info

Take the view name and field code from the active source Definition. For a Map field expression, read from the current row and let the enclosing Map advance it.
