---
title: RollbackTran
description: Sequentially rolls back active transactions on a data definition's database connections until all finish or the first rollback call raises.
sidebar_position: 2
classification: public
status: review-required
owner: Cam Hart
last_updated_by: Kevin Tobias
last_updated: "2026-11-16T23:15:15Z"
keywords: [velox, scripting, hidden-ancestor, data-definition, transaction, rollback]
---

```Delphi
function RollbackTran: Boolean;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Data: TvxDBDef;
begin
  // This helper returns False after logging failure. The calling event must check the result and Exit before doing further work; an Exit inside the helper does not exit its caller. Follow mandatory script failure handling.
  // Sequentially rolls back active transactions on a data definition's database connections until all finish or the first rollback call raises.
  // Use this in a Map with a database source Definition.
  Data := Source;
  if Data = nil then Exit;
  Value := False;
  if Data = nil then
  begin
    LogError('No data definition is available.');
    Exit;
  end;
  if not Data.RollbackTran then
  begin
    LogError('One or more database rollbacks failed.');
    Exit;
  end;
  Value := True;
end;
```

### Usage

`RollbackTran` sequentially rolls back active transactions on a data definition's database connections until all finish or the first rollback call raises.

- Always inspect the Boolean result and assume cleanup may be incomplete when false.
- A true result means no function call raised; it does not prove that a transaction existed or that every prior external effect was reversible.
- Rollback cannot undo a connection already committed by an earlier step or by a partial `CommitTran`.

### Additional Technical Info

`RollbackTran` asks the configured database connections to roll back their current transactions in list order.

If the data definition's internal transaction-started flag is true, the method logs one rollback message and clears that flag. It still enters the connection loop when the flag was already false.

The group method does not inspect the lower-level Boolean, so normal completion returns true even if every connection was a no-op or the list was empty.

If a connection call raises, the exception is logged, the result becomes false and the `while Result` condition prevents later connections from being visited.

### Additional AI Info

Use `Data.RollbackTran` with the `TvxDataDef` receiver illustrated here. The example obtains `Data` from [Source](../../../../Variables/Modules/Source.md). The Code Library also has `RollbackTran` on `TvxDBCon`. Use the receiver’s declaration to choose the call.

<small>Created 2026-07-15</small>
