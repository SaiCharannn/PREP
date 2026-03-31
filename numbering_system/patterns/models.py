from django.db import models

class NumPatMaster(models.Model):
    institution_id = models.CharField(max_length=20)
    num_pat_id = models.CharField(max_length=30, primary_key=True)
    pattern_name = models.CharField(max_length=100)
    remarks = models.CharField(max_length=255, blank=True, null=True)

    seq_start = models.BigIntegerField()
    seq_end = models.BigIntegerField()
    seq_step = models.IntegerField()

    status = models.CharField(max_length=20, default='ACTIVE')

    created_datetime = models.DateTimeField(auto_now_add=True)
    modified_datetime = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.pattern_name


class NumPatDetails(models.Model):
    institution_id = models.CharField(max_length=20)
    num_pat = models.ForeignKey(NumPatMaster, on_delete=models.CASCADE)

    token_order = models.IntegerField()
    token_id = models.CharField(max_length=20)
    token_value = models.CharField(max_length=100, null=True, blank=True)

    seq_length = models.IntegerField(null=True, blank=True)
    reset_policy = models.CharField(max_length=20, default='NEVER')

    def __str__(self):
        return f"{self.token_id} - {self.token_order}"


class NumPatSeq(models.Model):
    institution_id = models.CharField(max_length=20)
    num_pat = models.ForeignKey(NumPatMaster, on_delete=models.CASCADE)
    period_key = models.CharField(max_length=20)

    last_number = models.BigIntegerField()

    class Meta:
        unique_together = ('institution_id', 'num_pat', 'period_key')