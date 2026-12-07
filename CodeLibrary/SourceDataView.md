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
