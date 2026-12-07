### Example

```Delphi
procedure OnMapEvent(var Value: Variant);
begin
  // Replace MyVariable with the code of a text variable in the %s group.
  Value := %s['MyVariable'].AsString;
end;
```

### Usage

Read a configured value from the `%s` Variable Group by its variable code. Use AsString when the Map field needs text.

### Additional AI Info

Resolve the configured group and variable code in the selected environment before inserting the expression. Choose the accessor for the destination field type.
